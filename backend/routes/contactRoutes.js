const router = require("express").Router();
const nodemailer = require("nodemailer");
const handlebars = require("handlebars");
const fs = require("fs");
const path = require("path");

let transporter = nodemailer.createTransport({
  host: "smtp.ionos.de",
  port: 587,
  secure: false,
  auth: {
    user: process.env.MAIL_ADRESS,
    pass: process.env.MAIL_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

const requestTimes = {};

// Middleware to check request interval
const rateLimiter = (req, res, next) => {
  const clientIp = req.ip;
  const currentTime = Date.now();

  if (requestTimes[clientIp]) {
    const elapsedTime = (currentTime - requestTimes[clientIp]) / 1000;
    const waitTime = 30 - elapsedTime;

    if (waitTime > 0) {
      return res
        .status(300)
        .send(`${waitTime.toFixed(0)} Sekunden bis zur nächsten Freigabe`);
    }
  }

  requestTimes[clientIp] = currentTime;
  next();
};

router.post("/", rateLimiter, async (req, res) => {
  try {
    const contactForm = req.body;
    console.log(contactForm);

    const templatePath = path.join(__dirname, "../mail/hbs/ContactMail.hbs");
    const source = fs.readFileSync(templatePath, "utf8");
    const template = handlebars.compile(source);

    const mailOptions = {
      from: `Spotlees Kontaktformular <${process.env.MAIL_ADRESS}>`,
      to: process.env.MAIL_ADRESS,
      subject: `Neue "${contactForm.subject}" Anfrage!`,
      html: template({
        subject: `Neue "${contactForm.subject}" Anfrage!`,
        name: contactForm.name,
        email: contactForm.email,
        message: contactForm.message,
        mobile: contactForm.mobile,
      }),
    };

    let info = await transporter.sendMail(mailOptions);
    console.log("Message sent: %s", info.messageId);

    res.status(200).json({
      error: false,
      message: "Ihre Nachricht wurde erfolgreich übermittelt.",
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({
        error: true,
        message:
          error.message || "Ihre Nachricht konnte nicht übermittelt werden",
      });
  }
});

module.exports = router;
