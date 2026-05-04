

export const emailtemplate = (token)=>{


return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirmation Email</title>
    <style>
        body, html {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
            line-height: 1.6;
            background-color: #f9f9f9;
        }
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #ffffff;
            border: 1px solid #ddd;
        }
        .header {
            text-align: center;
            padding: 20px 0;
            background-color: #4CAF50;
            color: white;
        }
        .content {
            padding: 20px;
        }
        .footer {
            text-align: center;
            padding: 10px;
            font-size: 12px;
            color: #777;
            background-color: #f1f1f1;
        }
        .button {
            display: inline-block;
            padding: 10px 20px;
            background-color: #4CAF50;
            color: white;
            text-decoration: none;
            border-radius: 5px;
        }
        @media screen and (max-width: 600px) {
            .email-container {
                width: 100%;
                padding: 10px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header -->
        <div class="header">
            <h1>Confirm Your Email Address</h1>
        </div>

        <!-- Content -->
        <div class="content">
            <h2>Hello [Recipient's Name],</h2>
            <p>Thank you for signing up with [Your Company]. To complete your registration, please confirm your email address by clicking the button below:</p>
            <p><a href="http://localhost:3000/verify/${token}" class="button">Confirm Email</a></p>
            <p>If you did not sign up for this account, you can safely ignore this email.</p>
            <p>Best regards,<br>The [Your Company] Team</p>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p>You are receiving this email because you signed up for [Your Company].</p>
            <p><a href="#">Unsubscribe</a> | <a href="#">View in Browser</a></p>
        </div>
    </div>
</body>
</html>













`




}