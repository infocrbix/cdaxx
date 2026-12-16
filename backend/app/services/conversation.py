import re
import uuid
from typing import Optional, Dict, Any, List

from sqlalchemy.orm import Session

from app.db_models import ChatSession, ChatMessage, StudentEnquiry
from app.schemas.enquiry import ChatbotResponse

# ── States ───────────────────────────────────────────────────────────
S_NAME         = "collect_name"
S_EMAIL        = "collect_email"
S_PHONE        = "collect_phone"
S_CATEGORY     = "category_selection"
S_SUB          = "sub_category"
S_COURSE       = "course_selection"
S_EXPERIENCE   = "experience"
S_MODE         = "mode"
S_SCHEDULE     = "schedule"
S_CONFIRMATION = "confirmation"
S_COMPLETED    = "completed"

# ── Decision tree data ───────────────────────────────────────────────
CATEGORY_OPTIONS = ["Courses & Training", "Certifications", "Placement Assistance", "Fees & Scholarships", "Other"]

SUBCATEGORY: Dict[str, List[str]] = {
    "Courses & Training":    ["Programming", "Data Analytics", "Artificial Intelligence", "Cloud Computing", "UI/UX Design"],
    "Certifications":        ["Technical Certifications", "Professional Certifications", "Industry Certifications", "Exam Preparation"],
    "Placement Assistance":  ["Resume Building", "Mock Interviews", "Job Referrals", "Career Counselling"],
    "Fees & Scholarships":   ["Course Fees", "EMI Options", "Scholarship Eligibility", "Refund Policy"],
    "Other":                 ["Admission Process", "Batch Schedule", "Infrastructure & Labs", "Something Else"],
}

COURSES: Dict[str, List[str]] = {
    "Programming":              ["Python", "Java", "C / C++", "Full Stack Development", "React / Node.js"],
    "Data Analytics":           ["Data Analytics Fundamentals", "SQL & Databases", "Power BI", "Python for Data Science"],
    "Artificial Intelligence":  ["Machine Learning", "Deep Learning", "Generative AI", "NLP", "Data Science"],
    "Cloud Computing":          ["AWS", "Microsoft Azure", "Google Cloud Platform", "DevOps & CI/CD"],
    "UI/UX Design":             ["Figma & Prototyping", "User Research", "Interaction Design"],
}

SCHEDULE_OPTIONS = ["Weekdays (Mon–Fri)", "Weekends (Sat–Sun)", "Flexible / Self-paced"]
MODE_OPTIONS     = ["Online", "Offline", "Hybrid"]
EXP_OPTIONS      = ["Fresher / Student", "Working Professional", "Career Switcher"]

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PHONE_RE = re.compile(r"^\+?[\d\s\-]{7,15}$")


def _valid_email(v: str) -> bool:
    return bool(EMAIL_RE.match(v or ""))

def _valid_phone(v: str) -> bool:
    return bool(PHONE_RE.match(v or ""))


def _resp(session_id: str, state: str, message: str, input_type: str,
          options: Optional[List[str]] = None, completed: bool = False,
          enquiry: Optional[Dict[str, Any]] = None,
          error: Optional[str] = None) -> ChatbotResponse:
    return ChatbotResponse(
        session_id=session_id, state=state, message=message,
        input_type=input_type, options=options or [],
        completed=completed, enquiry=enquiry, error=error,
    )


# ── In-memory fallback store (used when DB is unavailable) ───────────
_fallback_store: Dict[str, Dict[str, Any]] = {}


class FallbackEngine:
    """Pure in-memory decision tree — no DB dependency."""

    def __init__(self, session_id: str):
        self.sid = session_id
        if session_id not in _fallback_store:
            _fallback_store[session_id] = {"state": S_NAME, "data": {}}
        self._s = _fallback_store[session_id]

    def start(self) -> ChatbotResponse:
        self._s["state"] = S_NAME
        self._s["data"] = {}
        return _resp(self.sid, S_NAME,
                     "👋 Hi! Welcome to CDAX. I'm your learning advisor.\n\nMay I know your full name?",
                     "text")

    def process(self, message: Optional[str], option: Optional[str]) -> ChatbotResponse:
        state = self._s["state"]
        d = self._s["data"]

        if state == S_NAME:
            name = (message or "").strip()
            if not name:
                return _resp(self.sid, S_NAME, "Please enter your full name.", "text", error="Name required.")
            d["name"] = name
            self._s["state"] = S_EMAIL
            return _resp(self.sid, S_EMAIL,
                         f"Nice to meet you, **{name}**! 😊\n\nWhat's your email address?", "text")

        if state == S_EMAIL:
            email = (message or "").strip()
            if not _valid_email(email):
                return _resp(self.sid, S_EMAIL, "Please enter a valid email address.", "text", error="Invalid email.")
            d["email"] = email
            self._s["state"] = S_PHONE
            return _resp(self.sid, S_PHONE, "Great! What's your phone number?", "text")

        if state == S_PHONE:
            phone = (message or "").strip()
            if not _valid_phone(phone):
                return _resp(self.sid, S_PHONE, "Please enter a valid phone number.", "text", error="Invalid phone.")
            d["phone"] = phone
            self._s["state"] = S_CATEGORY
            return _resp(self.sid, S_CATEGORY,
                         "What are you looking for today? 👇", "options", options=CATEGORY_OPTIONS)

        if state == S_CATEGORY:
            if option not in CATEGORY_OPTIONS:
                return _resp(self.sid, S_CATEGORY, "Please select one of the options below.", "options",
                             options=CATEGORY_OPTIONS, error="Invalid selection.")
            d["category"] = option
            self._s["state"] = S_SUB
            sub_opts = SUBCATEGORY[option]
            q = {"Courses & Training": "Which area interests you?",
                 "Certifications": "Which certification track?",
                 "Placement Assistance": "What kind of placement support do you need?",
                 "Fees & Scholarships": "What would you like to know about fees?",
                 "Other": "Please select your topic:"}.get(option, "Please select:")
            return _resp(self.sid, S_SUB, q, "options", options=sub_opts)

        if state == S_SUB:
            sub_opts = SUBCATEGORY.get(d.get("category", ""), [])
            if option not in sub_opts:
                return _resp(self.sid, S_SUB, "Please select one of the options below.", "options",
                             options=sub_opts, error="Invalid selection.")
            d["sub_category"] = option
            if d["category"] == "Courses & Training" and option in COURSES:
                self._s["state"] = S_COURSE
                return _resp(self.sid, S_COURSE, "Which specific course are you interested in?",
                             "options", options=COURSES[option])
            self._s["state"] = S_EXPERIENCE
            return _resp(self.sid, S_EXPERIENCE, "What best describes you?", "options", options=EXP_OPTIONS)

        if state == S_COURSE:
            sub = d.get("sub_category", "")
            course_opts = COURSES.get(sub, [])
            if option not in course_opts:
                return _resp(self.sid, S_COURSE, "Please select a course from the list.", "options",
                             options=course_opts, error="Invalid selection.")
            d["course"] = option
            self._s["state"] = S_EXPERIENCE
            return _resp(self.sid, S_EXPERIENCE, "What best describes you?", "options", options=EXP_OPTIONS)

        if state == S_EXPERIENCE:
            if option not in EXP_OPTIONS:
                return _resp(self.sid, S_EXPERIENCE, "Please select one of the options.", "options",
                             options=EXP_OPTIONS, error="Invalid selection.")
            d["experience"] = option
            self._s["state"] = S_MODE
            return _resp(self.sid, S_MODE, "How would you prefer to learn?", "options", options=MODE_OPTIONS)

        if state == S_MODE:
            if option not in MODE_OPTIONS:
                return _resp(self.sid, S_MODE, "Please select a learning mode.", "options",
                             options=MODE_OPTIONS, error="Invalid selection.")
            d["mode"] = option
            self._s["state"] = S_SCHEDULE
            return _resp(self.sid, S_SCHEDULE, "When would you like to attend?", "options", options=SCHEDULE_OPTIONS)

        if state == S_SCHEDULE:
            if option not in SCHEDULE_OPTIONS:
                return _resp(self.sid, S_SCHEDULE, "Please select a schedule.", "options",
                             options=SCHEDULE_OPTIONS, error="Invalid selection.")
            d["schedule"] = option
            self._s["state"] = S_CONFIRMATION
            return _resp(self.sid, S_CONFIRMATION, self._confirm_msg(d), "options",
                         options=["✅ Confirm & Submit", "🔄 Start Over"])

        if state == S_CONFIRMATION:
            if option == "🔄 Start Over":
                return self.start()
            if option != "✅ Confirm & Submit":
                return _resp(self.sid, S_CONFIRMATION, self._confirm_msg(d), "options",
                             options=["✅ Confirm & Submit", "🔄 Start Over"], error="Please confirm or restart.")
            self._s["state"] = S_COMPLETED
            return _resp(self.sid, S_COMPLETED,
                         f"🎉 Thank you, **{d.get('name')}**! Your enquiry has been recorded.\n\n"
                         "Our team will reach out to you within 24 hours. Have a great day! 😊",
                         "completed", completed=True, enquiry=self._summary(d))

        return self.start()

    def _confirm_msg(self, d: Dict) -> str:
        lines = [
            "📋 **Please review your details:**\n",
            f"👤 Name: {d.get('name', '—')}",
            f"📧 Email: {d.get('email', '—')}",
            f"📱 Phone: {d.get('phone', '—')}",
            f"📚 Category: {d.get('category', '—')}",
            f"🔖 Sub-topic: {d.get('sub_category', '—')}",
        ]
        if d.get("course"):
            lines.append(f"🎓 Course: {d['course']}")
        lines += [
            f"💼 Experience: {d.get('experience', '—')}",
            f"💻 Mode: {d.get('mode', '—')}",
            f"🗓 Schedule: {d.get('schedule', '—')}",
        ]
        return "\n".join(lines)

    def _summary(self, d: Dict) -> Dict[str, Any]:
        return {
            "student_name": d.get("name"),
            "student_email": d.get("email"),
            "student_phone": d.get("phone"),
            "enquiry_category": d.get("category"),
            "sub_category": d.get("sub_category"),
            "selected_course": d.get("course"),
            "experience": d.get("experience"),
            "mode": d.get("mode"),
            "schedule": d.get("schedule"),
        }


# ── DB-backed engine ─────────────────────────────────────────────────
class ConversationEngine:
    def __init__(self, db: Session, session_id: str):
        self.db = db
        self.sid = session_id
        self.session = db.query(ChatSession).filter(ChatSession.id == session_id).first()
        if not self.session:
            self.session = ChatSession(id=session_id, current_state=S_NAME, status="active")
            db.add(self.session)
            db.commit()
            db.refresh(self.session)

    def _save(self, role: str, content: str, options: Optional[List[str]] = None):
        self.db.add(ChatMessage(session_id=self.sid, role=role, content=content, options=options))
        self.db.commit()

    def _update(self, **kw) -> ChatSession:
        for k, v in kw.items():
            setattr(self.session, k, v)
        self.db.commit()
        self.db.refresh(self.session)
        return self.session

    def start(self) -> ChatbotResponse:
        self._update(current_state=S_NAME, status="active",
                     student_name=None, student_email=None,
                     enquiry_category=None, sub_category=None,
                     selected_course=None, answers=None)
        msg = "👋 Hi! Welcome to CDAX. I'm your learning advisor.\n\nMay I know your full name?"
        self._save("bot", msg)
        return _resp(self.sid, S_NAME, msg, "text")

    def process(self, message: Optional[str], option: Optional[str]) -> ChatbotResponse:
        s = self.session.current_state
        if s == S_NAME:         return self._name(message)
        if s == S_EMAIL:        return self._email(message)
        if s == S_PHONE:        return self._phone(message)
        if s == S_CATEGORY:     return self._category(option)
        if s == S_SUB:          return self._sub(option)
        if s == S_COURSE:       return self._course(option)
        if s == S_EXPERIENCE:   return self._experience(option)
        if s == S_MODE:         return self._mode(option)
        if s == S_SCHEDULE:     return self._schedule(option)
        if s == S_CONFIRMATION: return self._confirm(option)
        if s == S_COMPLETED:    return self.start()
        return self.start()

    def _name(self, message):
        name = (message or "").strip()
        if not name:
            return _resp(self.sid, S_NAME, "Please enter your full name.", "text", error="Name required.")
        self._update(student_name=name, current_state=S_EMAIL)
        self._save("student", name)
        msg = f"Nice to meet you, **{name}**! 😊\n\nWhat's your email address?"
        self._save("bot", msg)
        return _resp(self.sid, S_EMAIL, msg, "text")

    def _email(self, message):
        email = (message or "").strip()
        if not _valid_email(email):
            return _resp(self.sid, S_EMAIL, "Please enter a valid email address.", "text", error="Invalid email.")
        self._update(student_email=email, current_state=S_PHONE)
        self._save("student", email)
        msg = "Great! What's your phone number?"
        self._save("bot", msg)
        return _resp(self.sid, S_PHONE, msg, "text")

    def _phone(self, message):
        phone = (message or "").strip()
        if not _valid_phone(phone):
            return _resp(self.sid, S_PHONE, "Please enter a valid phone number.", "text", error="Invalid phone.")
        answers = self.session.answers or {}
        answers["phone"] = phone
        self._update(answers=answers, current_state=S_CATEGORY)
        self._save("student", phone)
        msg = "What are you looking for today? 👇"
        self._save("bot", msg, options=CATEGORY_OPTIONS)
        return _resp(self.sid, S_CATEGORY, msg, "options", options=CATEGORY_OPTIONS)

    def _category(self, option):
        if option not in CATEGORY_OPTIONS:
            return _resp(self.sid, S_CATEGORY, "Please select one of the options below.", "options",
                         options=CATEGORY_OPTIONS, error="Invalid selection.")
        self._update(enquiry_category=option, current_state=S_SUB)
        self._save("student", option)
        sub_opts = SUBCATEGORY[option]
        q = {"Courses & Training": "Which area interests you?",
             "Certifications": "Which certification track?",
             "Placement Assistance": "What kind of placement support do you need?",
             "Fees & Scholarships": "What would you like to know about fees?",
             "Other": "Please select your topic:"}.get(option, "Please select:")
        self._save("bot", q, options=sub_opts)
        return _resp(self.sid, S_SUB, q, "options", options=sub_opts)

    def _sub(self, option):
        sub_opts = SUBCATEGORY.get(self.session.enquiry_category or "", [])
        if option not in sub_opts:
            return _resp(self.sid, S_SUB, "Please select one of the options below.", "options",
                         options=sub_opts, error="Invalid selection.")
        self._update(sub_category=option)
        self._save("student", option)
        if self.session.enquiry_category == "Courses & Training" and option in COURSES:
            self._update(current_state=S_COURSE)
            msg = "Which specific course are you interested in?"
            self._save("bot", msg, options=COURSES[option])
            return _resp(self.sid, S_COURSE, msg, "options", options=COURSES[option])
        self._update(current_state=S_EXPERIENCE)
        msg = "What best describes you?"
        self._save("bot", msg, options=EXP_OPTIONS)
        return _resp(self.sid, S_EXPERIENCE, msg, "options", options=EXP_OPTIONS)

    def _course(self, option):
        course_opts = COURSES.get(self.session.sub_category or "", [])
        if option not in course_opts:
            return _resp(self.sid, S_COURSE, "Please select a course from the list.", "options",
                         options=course_opts, error="Invalid selection.")
        self._update(selected_course=option, current_state=S_EXPERIENCE)
        self._save("student", option)
        msg = "What best describes you?"
        self._save("bot", msg, options=EXP_OPTIONS)
        return _resp(self.sid, S_EXPERIENCE, msg, "options", options=EXP_OPTIONS)

    def _experience(self, option):
        if option not in EXP_OPTIONS:
            return _resp(self.sid, S_EXPERIENCE, "Please select one of the options.", "options",
                         options=EXP_OPTIONS, error="Invalid selection.")
        answers = dict(self.session.answers or {})
        answers["experience"] = option
        self._update(answers=answers, current_state=S_MODE)
        self._save("student", option)
        msg = "How would you prefer to learn?"
        self._save("bot", msg, options=MODE_OPTIONS)
        return _resp(self.sid, S_MODE, msg, "options", options=MODE_OPTIONS)

    def _mode(self, option):
        if option not in MODE_OPTIONS:
            return _resp(self.sid, S_MODE, "Please select a learning mode.", "options",
                         options=MODE_OPTIONS, error="Invalid selection.")
        answers = dict(self.session.answers or {})
        answers["mode"] = option
        self._update(answers=answers, current_state=S_SCHEDULE)
        self._save("student", option)
        msg = "When would you like to attend?"
        self._save("bot", msg, options=SCHEDULE_OPTIONS)
        return _resp(self.sid, S_SCHEDULE, msg, "options", options=SCHEDULE_OPTIONS)

    def _schedule(self, option):
        if option not in SCHEDULE_OPTIONS:
            return _resp(self.sid, S_SCHEDULE, "Please select a schedule.", "options",
                         options=SCHEDULE_OPTIONS, error="Invalid selection.")
        answers = dict(self.session.answers or {})
        answers["schedule"] = option
        self._update(answers=answers, current_state=S_CONFIRMATION)
        self._save("student", option)
        msg = self._confirm_msg()
        self._save("bot", msg, options=["✅ Confirm & Submit", "🔄 Start Over"])
        return _resp(self.sid, S_CONFIRMATION, msg, "options", options=["✅ Confirm & Submit", "🔄 Start Over"])

    def _confirm(self, option):
        if option == "🔄 Start Over":
            return self.start()
        if option != "✅ Confirm & Submit":
            return _resp(self.sid, S_CONFIRMATION, self._confirm_msg(), "options",
                         options=["✅ Confirm & Submit", "🔄 Start Over"], error="Please confirm or restart.")
        existing = self.db.query(StudentEnquiry).filter(StudentEnquiry.session_id == self.sid).first()
        if existing:
            return _resp(self.sid, S_COMPLETED,
                         "Your enquiry has already been recorded. Our team will contact you shortly.",
                         "completed", completed=True, enquiry=self._summary())
        answers = self.session.answers or {}
        enq = StudentEnquiry(
            session_id=self.sid,
            student_name=self.session.student_name,
            student_email=self.session.student_email,
            enquiry_category=self.session.enquiry_category,
            sub_category=self.session.sub_category,
            selected_course=self.session.selected_course,
            answers=answers,
        )
        self.db.add(enq)
        self._update(status="completed", current_state=S_COMPLETED)
        self.db.commit()
        msg = (f"🎉 Thank you, **{self.session.student_name}**! Your enquiry has been recorded.\n\n"
               "Our team will reach out to you within 24 hours. Have a great day! 😊")
        self._save("bot", msg)
        return _resp(self.sid, S_COMPLETED, msg, "completed", completed=True, enquiry=self._summary())

    def _confirm_msg(self) -> str:
        answers = self.session.answers or {}
        lines = [
            "📋 **Please review your details:**\n",
            f"👤 Name: {self.session.student_name or '—'}",
            f"📧 Email: {self.session.student_email or '—'}",
            f"📱 Phone: {answers.get('phone', '—')}",
            f"📚 Category: {self.session.enquiry_category or '—'}",
            f"🔖 Sub-topic: {self.session.sub_category or '—'}",
        ]
        if self.session.selected_course:
            lines.append(f"🎓 Course: {self.session.selected_course}")
        lines += [
            f"💼 Experience: {answers.get('experience', '—')}",
            f"💻 Mode: {answers.get('mode', '—')}",
            f"🗓 Schedule: {answers.get('schedule', '—')}",
        ]
        return "\n".join(lines)

    def _summary(self) -> Dict[str, Any]:
        answers = self.session.answers or {}
        return {
            "student_name": self.session.student_name,
            "student_email": self.session.student_email,
            "student_phone": answers.get("phone"),
            "enquiry_category": self.session.enquiry_category,
            "sub_category": self.session.sub_category,
            "selected_course": self.session.selected_course,
            "experience": answers.get("experience"),
            "mode": answers.get("mode"),
            "schedule": answers.get("schedule"),
        }
