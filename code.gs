
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const name = data.name || "";
    const phone = data.phone || "";
    const email = data.email || "";
    const courseName = data.courseName || "";
    const message = data.message || "";

    // Basic validation
    if (!name || !phone || !email || !courseName || !message) {
      throw new Error("All fields are required");
    }

    const recipient = "kamleshkshirsagar80@gmail.com";

    // 1. Admin notification
    const adminSubject = "New Course Enquiry - CDAX";

    const adminBody = `
New Contact Form Submission

Name: ${name}
Phone: ${phone}
Email: ${email}
Course Name: ${courseName}

Message:
${message}

-------------------------
CDAX Website Contact Form
`;

    MailApp.sendEmail({
      to: recipient,
      subject: adminSubject,
      body: adminBody,
      replyTo: email
    });

    // 2. Client confirmation
    const clientSubject = "Thank You for Your Course Enquiry - CDAX";

    const clientBody = `
Dear ${name},

Thank you for showing interest in CDAX!

We have successfully received your enquiry. Our team will contact you soon with further details.

Your Enquiry Details:

Name: ${name}
Phone: ${phone}
Email: ${email}
Course Name: ${courseName}

Your Message:
${message}

We appreciate your interest in CDAX and look forward to assisting you.

Best Regards,
CDAX Team
`;

    MailApp.sendEmail({
      to: email,
      subject: clientSubject,
      body: clientBody,
      name: "CDAX Team",
      replyTo: recipient
    });

    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: "Enquiry submitted successfully"
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
