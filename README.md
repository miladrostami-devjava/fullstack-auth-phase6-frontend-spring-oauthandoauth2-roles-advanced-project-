# Fullstack Authentication with Password Recovery, Google OAuth2, and Gmail SMTP - README
Overview
This project implements a full-stack authentication system with enhanced features for user registration, login, and password recovery. The system supports:

Local authentication using username, email, and password.
Google OAuth2 for seamless registration and login using Gmail accounts.
Password recovery via Gmail SMTP, allowing users to reset their passwords securely using emailed reset links.
Password recovery without email (basic username/email verification, used as a fallback).

The project is built with Spring Boot (backend) and Next.js (frontend), providing a robust foundation for secure user authentication and management.

## Features

Local Registration and Login: Users can register and log in using a username, email, and password, with passwords securely hashed using Spring Security.
Google OAuth2 Integration: Users can register or log in using their Gmail accounts via Google OAuth2, with automatic user creation in the database.
Password Recovery via Gmail SMTP: Users can request a password reset link sent to their email using Gmail’s SMTP service, with a secure reset token.
Password Recovery without Email: A fallback mechanism allows password reset by verifying username and email (no email/OTP required, less secure).
JWT-based Authentication: Secure token-based authentication for API access.
Database Integration: MySQL database with tables for users and password reset tokens.
Frontend Validation: Client-side validation for all input forms to ensure data integrity.

## Features (New)

Role-based Access Control (RBAC):

A system of roles and hierarchical access for users (Admin, User and other custom roles).

Ability to assign multiple roles to a user and define hierarchies between roles.

Account Lockout Service:

Lock a user account after several unsuccessful login attempts to prevent brute-force attacks.

Unlock the account automatically after a specified period of time or by the admin.

Audit Logs:

Record user role changes in the database with information about the acting user, the target user, the role, the operation and the time.

## Backend Updates

### New Tables for Roles and Access Control:

roles: Store information about roles and their hierarchies.

user_roles: Assign roles to users (Many-to-Many).

role_change_audit: Record role changes for logging and security.

persistent_logins: Support for Remember Me or long-term login.

### New Services:

AccountLockoutService: Manage account lockout and unlock.

Role and Permission Management APIs (to be documented soon).

Frontend Updates

Admin Panel:

Manage users, roles, and permissions.

Conditional UI Rendering:

Show different parts of the UI based on user role.

Security Feedback:

Show messages and warnings when an account is locked or inaccessible.



### Important Notes & Security Considerations

Password Recovery without Email: Verifying only username and email is insecure, as anyone with this information could reset a password. This is included as a basic fallback and should be enhanced in production with email/OTP verification.
Password Recovery via Gmail SMTP: Uses secure reset tokens sent via email. Ensure the Gmail account’s App Password is correctly configured (see Setup section).
Google OAuth2: Relies on Google’s secure authentication flow. Ensure client ID and secret are stored securely (not hardcoded in production).
Security Recommendations for Production:
Add rate limiting or CAPTCHA to prevent brute-force attacks on password recovery endpoints.
Use environment variables for sensitive data (e.g., Gmail App Password, OAuth2 client secrets).
Consider integrating additional email services (e.g., SendGrid, Amazon SES) for higher email quotas in production.


The current implementation is a foundation for a secure authentication system and can be extended with additional security measures.


### Architecture Changes
Backend (Spring Boot)

New REST API Endpoints:

POST /api/auth/register: Register a new user with username, email, and password.
POST /api/auth/login: Authenticate a user and return a JWT token.
POST /api/auth/forgot-password-email: Request a password reset link sent via Gmail SMTP, generating a secure reset token.
POST /api/auth/password-recovery/request: Request a password reset token using username and email (no email sending).
POST /api/auth/password-recovery/confirm: Confirm password reset using a token and new password.
/login/oauth2/code/google: Handle Google OAuth2 callback for registration/login.


Database:

Table user: Stores user data (id, username, email, password, oauth_id, provider, role, profile_photo).
Table password_reset_tokens: Stores reset tokens (id, user_id, token, expiry_date) for secure password recovery.
Passwords are hashed using Spring Security’s BCryptPasswordEncoder.


## Google OAuth2:

Integrated with Spring Security’s OAuth2 client to support Google login/registration.
User data (email, OAuth ID) is extracted from Google’s OIDC response and stored in the database.


## Gmail SMTP:

Configured to send password reset emails using JavaMailSender with Gmail’s SMTP server (smtp.gmail.com:587).
Uses an App Password for secure authentication (2-Step Verification required).



## Frontend (Next.js)

New Pages/Components:

Login Page: Supports local login and Google OAuth2 login (via a "Login with Google" button).
Registration Page: Allows local registration with username, email, and password.
Password Recovery Request Form: Collects username and email for non-email reset or email for Gmail SMTP reset.
Password Reset Form: Accepts a reset token and new password to update the user’s password.
OAuth Callback Page: Handles Google OAuth2 redirect and processes the JWT token.


## API Integration:

Uses fetch for API calls to backend endpoints with proper error handling.
Client-side validation ensures valid input (e.g., email format).


UI/UX:

Responsive design with Tailwind CSS for a clean user experience.
Displays success/error messages for all authentication and recovery operations.




#### Repository Links

Backend Repository: [Backend-phase6](https://github.com/miladrostami-devjava/fullstack-auth-phase6-backend-spring-oauthandoauth2-roles-advanced-project-)
Frontend Repository: [Frontend-phase6](https://github.com/miladrostami-devjava/fullstack-auth-phase6-frontend-spring-oauthandoauth2-roles-advanced-project-)


Setup Instructions
Backend Setup

Prerequisites:

Java 17+, Maven, MySQL.
A Gmail account with 2-Step Verification enabled for SMTP.
Google Cloud Console project with OAuth2 credentials (Client ID and Secret).


Configuration:

Update application-oauth.yml with:spring:
datasource:
url: jdbc:mysql://localhost:3306/your_database
username: your_db_username
password: your_db_password
mail:
host: smtp.gmail.com
port: 587
username: your-email@gmail.com
password: your-app-password # Generated from Google Account > Security > App Passwords
properties:
mail:
smtp:
auth: true
starttls:
enable: true
security:
oauth2:
client:
registration:
google:
client-id: your-google-client-id
client-secret: your-google-client-secret
redirect-uri: http://localhost:9090/login/oauth2/code/google
scope: openid,email,profile


Generate an App Password in your Google Account (Security > App Passwords > Select App: Mail > Select Device: Other).


Run the Backend:
mvn spring-boot:run


The backend runs on http://localhost:9090.



Frontend Setup

Prerequisites:

Node.js 18+, npm/yarn.
Backend running on http://localhost:9090.


Configuration:

Ensure API endpoints in frontend code point to http://localhost:9090/api/auth/*.
Update OAuth redirect URI in Google Cloud Console to match frontend callback (e.g., http://localhost:3000/oauth-callback).


Run the Frontend:
cd frontend
npm install
npm run dev


The frontend runs on http://localhost:3000.




How to Use
1. Local Registration and Login

Register: Go to http://localhost:3000/register, enter username, email, and password.
Login: Go to http://localhost:3000/login, enter username and password to receive a JWT token.

2. Google OAuth2 Registration/Login

On the login page (http://localhost:3000/login), click "Login with Google".
Authenticate with your Gmail account.
The backend creates a user (if new) or logs in the existing user, returning a JWT token.
Redirected to http://localhost:3000/oauth-callback to store the token and navigate to the profile page.

3. Password Recovery via Gmail SMTP

Go to http://localhost:3000/forgot-password-email.
Enter your email (e.g., your-email@gmail.com).
Receive a reset link via email (check inbox/spam).
Click the link (e.g., http://localhost:3000/reset-password-email?token=your-token) and enter a new password.
Log in with the new password.

4. Password Recovery without Email

Go to http://localhost:3000/forgot-password.
Enter username and email.
Receive a reset token in the response (displayed in the UI).
Use the token in the reset form to set a new password.


Limitations & Next Steps

Password Recovery without Email: Lacks email/OTP verification, making it less secure. Add email confirmation or OTP in production.
Gmail SMTP Limits: Gmail has a 500-email/day limit. For production, consider SendGrid or Amazon SES.
Security Enhancements:
Implement rate limiting or CAPTCHA for password recovery endpoints.
Store sensitive data (e.g., OAuth2 secrets, App Password) in environment variables.


UI/UX: Improve user feedback for error cases and add loading states.
Token Security: Ensure JWT tokens are stored securely (e.g., HttpOnly cookies in production).


Summary
This full-stack authentication system provides:

Secure local registration/login with JWT and password hashing.
Google OAuth2 for seamless Gmail-based registration/login.
Password recovery via Gmail SMTP with secure reset tokens.
Fallback password recovery using username/email verification.
Full integration between Spring Boot backend and Next.js frontend.

The project is a solid foundation for scalable authentication and can be extended with additional security and usability features.

Contact / Support
For questions or help, please open an issue in the respective repository or contact the maintainer.

Thank you for using the fullstack-auth project!