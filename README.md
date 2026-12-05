
# Telehealth

![React Native](https://img.shields.io/badge/React_Native-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white)

Telehealth is a mobile application designed to help parents,
caregivers, and individuals organize and manage their therapies
in one convenient place.

SoftUni - [React Native Course](https://softuni.bg/trainings/5152/react-native-october-2026) Exam Project

## Download the Application

[Download Telehealth v1.1.0 APK](https://github.com/PalmiraGeorgieva/telehealth/releases/download/v1.1.0/Telehealth-v1.1.0.apk)

[GitHub Releases](https://github.com/PalmiraGeorgieva/telehealth/releases)

### Android Installation

1. Download the APK file on your Android device.
2. Open the downloaded file.
3. Allow installation from the download source if required.
4. Install and launch Telehealth.
5. Register a new account and start managing your therapies.

An internet connection is required to access the backend services.

The published v1.0.0 release has been tested on a physical Android device. Version 1.1.0 is under preparation; standalone APK testing is pending.

## Key Features

- User registration, login, and logout
- Persistent authentication sessions
- Protected navigation
- Personalized therapy dashboard
- Complete therapy CRUD operations
- Upcoming therapies overview
- Next therapy preview
- Pull-to-refresh functionality
- Swipe gestures for quick actions
- Form validation
- Native date and time pickers
- Daily, weekly, and monthly recurring therapies
- Optional recurrence end date
- Automatic next-session calculation
- Local therapy reminders (5, 15, 30, or 60 minutes before a session)
- Reminder synchronization on login and app startup
- Therapy type selection
- Profile photo selection and upload
- Persistent Light and Dark themes
- Loading, error, and empty states
- Cloud database and storage


## Screenshots

The following screenshots show the v1.0.0 interface.

### Dashboard – Light & Dark Mode

<p align="center">
  <img src="screenshots/dashboard-light.png" width="240" alt="Light Dashboard" />
  <img src="screenshots/dashboard-dark.png" width="240" alt="Dark Dashboard" />
</p>

### Authentication

<p align="center">
  <img src="screenshots/login.png" width="240" alt="Login" />
  <img src="screenshots/register-light.png" width="240" alt="Registration Light Mode" />
  <img src="screenshots/register-dark.png" width="240" alt="Registration Dark Mode" />
</p>

### Therapy Management

<p align="center">
  <img src="screenshots/therapies.png" width="240" alt="Therapies List" />
  <img src="screenshots/therapy-details.png" width="240" alt="Therapy Details" />
  <img src="screenshots/therapy-form.png" width="240" alt="Create Therapy" />
</p>

### Recurring Therapies & Notifications – v1.1.0

<p align="center">
  <img src="screenshots/weekly-recurrence.png" width="240" alt="Weekly Therapy Scheduling" />
  <img src="screenshots/recurrence-options.png" width="240" alt="Therapy Recurrence Options" />
  <img src="screenshots/reminder-options.png" width="240" alt="Therapy Reminder Options" />
</p>

### Local Notification on Android

<p align="center">
  <img src="screenshots/therapy-notification.png" width="240" alt="Local Therapy Reminder on Android" />
</p>

Local therapy notifications successfully tested on a physical Android device using the standalone v1.1.0 APK.

### User Profile & Settings

<p align="center">
  <img src="screenshots/profile.png" width="240" alt="User Profile and Settings" />
</p>


## Technologies Used

| Technology | Purpose |
| --- | --- |
| React Native | Mobile application development |
| Expo | Development environment and native APIs |
| JavaScript | Application logic |
| React Navigation | Stack and Bottom Tab navigation |
| Supabase Authentication | User authentication |
| Supabase PostgreSQL | Database and persistent data |
| Supabase Storage | Profile photo storage |
| AsyncStorage | Local persistence |
| React Context API | Theme management |
| Expo Image Picker | Image selection |
| Expo Image Manipulator | Image processing |
| React Native Gesture Handler | Swipe gestures |
| React Native Reanimated | Gesture animations |
| Expo Notifications | Local therapy reminders |
| React Native Community DateTimePicker | Native date and time selection |
| React Native Picker | Therapy type, recurrence, and reminder selection |
| EAS Build | Android APK generation |

## Installation and Local Development

### Prerequisites

- Node.js
- npm
- Git
- Expo Go or a compatible development environment
- Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/PalmiraGeorgieva/telehealth.git
cd telehealth
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

When using your own Supabase project, configure the
authentication service, therapies table, storage bucket,
and corresponding Row Level Security policies.

Never include a Supabase service role key in a mobile application.

### 4. Start the application

```bash
npx expo start
```

Scan the QR code using Expo Go on a compatible Android device.

To restart Expo and clear its cache:

```bash
npx expo start --clear
```

### 5. Generate an Android APK

Configure an Expo account and the required environment
variables for the EAS preview environment.

```bash
npx eas-cli@latest build --platform android --profile preview
```

---

# Functional Guide

## 1. Project Overview

**Application Name:** Telehealth

**Application Category / Topic:** Healthcare, Therapy Management
and Productivity

**Main Purpose:**

Telehealth helps parents, caregivers, and individuals organize
therapy information in a centralized mobile application.
Users can create, view, update, and delete therapy records,
including their type, description, duration, start date, optional start time, recurrence schedule, and reminder preferences.
The dashboard provides an overview of upcoming therapies,
making therapy management more convenient and accessible. Recurring sessions are calculated automatically, and optional local notifications remind users before scheduled sessions.

## 2. User Access & Permissions

### Guest (Not Authenticated)

Unauthenticated users can access:

- Login screen
- Register screen
- Light and Dark theme selection

Guests cannot access personal therapy records, the dashboard,
or the profile screen.

### Authenticated User

Authenticated users can access:

- Home Dashboard
- Therapies List
- Therapy Details
- Add Therapy Form
- Edit Therapy Form
- Profile Screen

Users can create, view, update, and delete their own therapy
records, change their profile photo, switch between themes,
and sign out.

Each user's therapy records are associated with their
authenticated user ID.

## 3. Authentication & Session Handling

### Authentication Flow

1. When the application starts, it checks for an existing
   Supabase authentication session.
2. A loading indicator is displayed during the initial
   authentication check.
3. If a valid session exists, the authenticated navigation
   structure is displayed.
4. If no session exists, the user is redirected to the
   Login screen.
5. New users can create an account through the Register screen.
6. After successful registration, the user can log in using
   their credentials.
7. Successful login provides access to the main application.
8. On logout, the authentication session is cleared and
   the guest navigation structure is displayed. Pending therapy reminders are cancelled on logout.

### Session Persistence

Supabase Authentication manages the user session.

The application checks the stored session on startup and
listens for authentication state changes.

Users with a valid persisted session can access the
application without entering their credentials again.

Reminder schedules are synchronized for the authenticated user on login and app startup.

## 4. Navigation Structure

### Root Navigation Logic

The application uses conditional navigation based on the
current authentication state.

Unauthenticated users can access Login and Register.

Authenticated users can access the main application tabs,
therapy details, and therapy forms.

### Main Navigation

The application uses two composed navigators:

- Native Stack Navigator
- Bottom Tab Navigator

The Bottom Tab Navigator contains three main sections:

| Tab | Description |
| --- | --- |
| Home | Dashboard and upcoming therapy overview |
| Therapies | List and management of therapy records |
| Profile | User information and application settings |

### Nested Navigation

The Bottom Tab Navigator is nested within the root
Native Stack Navigator.

The authenticated stack also contains the Therapy Details
and Therapy Form screens.

The Therapy Form screen is reused for both creating and
editing therapy records.

### Navigation Overview

```text
Root Stack Navigator
|
|-- Guest Navigation
|   |-- Login
|   |-- Register
|
|-- Authenticated Navigation
    |-- Main Tabs
    |   |-- Home
    |   |-- Therapies
    |   |-- Profile
    |
    |-- Therapy Details
    |-- Therapy Form
```

## 5. List to Details Flow

### List / Overview Screen

The Therapies screen displays the authenticated user's
therapy records using a FlatList.

Records are ordered by their start date.

Each therapy card provides an overview of the stored
therapy information.

Users can refresh the list by pulling down on the screen
or select a therapy to view its details.

The Add Therapy button opens the therapy creation form.

### Details Screen

When a user selects a therapy card, the application
navigates to the Therapy Details screen.

The selected therapy ID is passed through navigation
route parameters.

The application retrieves the corresponding record
from Supabase and displays:

- Therapy name
- Therapy type
- Description
- Duration
- Start date
- Start time, when specified
- Recurrence schedule and optional end date
- Reminder preference

Users can edit or delete the selected therapy.

The Next Therapy card on the Home screen also provides
navigation to the corresponding details screen.

## 6. Data Source & Backend

### Backend Type

Telehealth uses Supabase as a real cloud backend.

The backend provides:

- PostgreSQL database
- User authentication
- Persistent therapy records
- Profile image storage
- Row Level Security

### Database Structure

The main database table is `therapies`.

| Column | Data Type | Description |
| --- | --- | --- |
| id | UUID | Unique therapy identifier |
| user_id | UUID | Owner of the therapy record |
| name | Text | Therapy name |
| therapy_type | Text | Selected therapy category |
| description | Text | Therapy description |
| duration | Integer | Duration in minutes |
| start_date | Date | Therapy start date |
| start_time | Time | Optional session start time |
| recurrence | Text | none, daily, weekly, or monthly; defaults to none |
| recurrence_days | Integer[] | Selected weekly days (0 = Sunday, 6 = Saturday) |
| end_date | Date | Optional inclusive recurrence end date |
| reminder_minutes | Integer | Optional reminder offset: 5, 15, 30, or 60 |
| created_at | Timestamp | Record creation time |

### Data Security

Therapy records are associated with the authenticated
user's ID.

Row Level Security policies restrict access to records
owned by the authenticated user.

Profile photos are stored in a private Supabase Storage
bucket named `avatars`.

Signed URLs are used to display stored profile photos.

## 7. Data Operations (CRUD)

### Read (GET)

Therapy records are retrieved from Supabase using
the `select()` operation.

Data is displayed in:

- Home Dashboard
- Therapies List
- Therapy Details

The dashboard displays the total number of therapies,
the number of upcoming therapies, and the next therapy
based on the next calculated occurrence. Expired schedules and past non-recurring sessions are excluded from the upcoming overview. Monthly recurrence uses the last day of shorter months when necessary.

### Create (POST)

Users select Add Therapy and complete the therapy form.

After successful validation, the application inserts
the new record into Supabase using `insert()`.

The record is associated with the authenticated user's ID. If a reminder is configured, the application attempts to schedule local notifications.

After saving, the application returns to the previous
screen and refreshes the relevant data.

### Update (PATCH)

Users can edit an existing therapy through its details
screen or the available swipe action.

The therapy ID is passed to the Therapy Form screen.

Existing information is loaded and displayed in the form.

After validation, the record is updated using `update()`. Existing pending reminders for the therapy are cancelled and replaced according to the updated schedule.

The relevant screens refresh their data after navigation.

### Delete (DELETE)

Users can delete a therapy from its details screen or
through the available swipe action.

A confirmation dialog is displayed before deletion.

After confirmation, the record is removed from Supabase
using `delete()`.

Pending reminders associated with the deleted therapy are cancelled. The interface is updated to reflect the deleted record.

## 8. Forms & Validation

The application uses controlled form inputs and
client-side validation.

Validation messages are displayed below the corresponding
fields, helping users identify and correct invalid input.

The application includes standard text inputs and
non-standard input components:

- Therapy type picker
- Native date and time pickers
- Recurrence and reminder pickers
- Weekly day selection controls

The therapy form supports scrolling and keyboard-aware
spacing to prevent the keyboard from covering form fields.

## 9. Forms Used & Validation Rules

### Login Form

| Field | Validation |
| --- | --- |
| Email | Required, email format validation |
| Password | Required |

### Registration Form

| Field | Validation |
| --- | --- |
| Email | Required, email format validation |
| Password | Required, minimum 6 characters |
| Confirm Password | Required to match the password |

### Therapy Form

| Field | Validation |
| --- | --- |
| Therapy Name | Required, minimum 3 characters |
| Therapy Type | Selection required |
| Description | Required |
| Duration | Required, positive integer |
| Start Date | Selected through a native date picker |
| Start Time | Optional; required when a reminder is enabled |
| Recurrence | None, daily, weekly, or monthly |
| Weekly Days | At least one day required for weekly recurrence |
| End Date | Optional for recurring therapies; cannot precede the start date |
| Reminder | None, 5, 15, 30, or 60 minutes |

The same Therapy Form component is used for both
creating and updating therapy records.

Invalid form data prevents submission.

Loading states help prevent duplicate submissions.

## 10. Native Device Features

### Image Picker

The application uses Expo Image Picker to allow users
to select a profile photo from their device's media library.

The feature is available on the Profile screen.

The application requests the required media library
permission before accessing the image library.

Selected images are processed using Expo Image Manipulator
and uploaded to Supabase Storage.

The profile photo is retrieved when the user returns
to the Profile screen.

### Native Date and Time Pickers

The application uses a native Android date picker
to select the therapy start date, optional start time, and optional recurrence end date.

This provides a familiar and convenient date selection
experience.

### Local Notifications

Expo Notifications is used to schedule local therapy reminders on the device. Users can choose a reminder offset of 5, 15, 30, or 60 minutes before a session.

- A start time is required to enable reminders.
- Recurring reminders are scheduled within a rolling 90-day reminder horizon, subject to the recurrence end date.
- Past reminder times are skipped.
- Editing or deleting a therapy cancels its existing pending reminders.
- Logout cancels the user's pending therapy reminders; login and app startup synchronize them again.
- Notification permission is requested before scheduling.

Reminders are local, not remote push notifications. The rolling schedule is refreshed on login and app startup, not continuously in the background. Delivery depends on device permissions and Android settings. The Android configuration declares `SCHEDULE_EXACT_ALARM`; this does not guarantee that the permission is granted. Standalone v1.1.0 APK delivery testing is pending.

### Gestures and Animations

React Native Gesture Handler and React Native Reanimated
are used to provide swipe interactions.

Users can swipe the Next Therapy card on the Home
screen to reveal Edit and Delete actions.

### Pull-to-Refresh

The Therapies screen supports pull-to-refresh.

Users can manually retrieve the latest therapy records
without restarting the application.

## 11. Typical User Flow

1. The user launches Telehealth.
2. The user registers a new account or logs in.
3. The Home Dashboard displays the therapy overview.
4. The user opens the Therapies tab.
5. The user selects Add Therapy.
6. The user completes the therapy form, optionally selects a recurrence schedule and reminder, and submits it.
7. The newly created therapy appears in the list.
8. The user selects the therapy to view its details.
9. The user can edit or delete the therapy.
10. The user can access their profile, change their photo,
    or switch between Light and Dark themes.
11. The user can sign out of the application.

## 12. Error & Edge Case Handling

### Authentication Errors

Invalid credentials and authentication errors are
handled through user-friendly error messages.

Form validation prevents submission of incomplete
or incorrectly formatted credentials.

### Network and Data Errors

Asynchronous backend operations use error handling
to manage failed requests.

Loading indicators are displayed while data is being
retrieved or submitted.

The application provides feedback when an operation fails.

### Empty or Missing Data

The application displays appropriate empty states
when no therapy records are available.

The dashboard handles situations where the user
has no upcoming therapies.

The details screen handles unavailable therapy records.

### Additional Handling

- Confirmation before deleting therapy records
- Prevention of duplicate form submissions
- Image selection cancellation handling
- Media library permission handling
- Profile image upload error handling
- Weekly recurrence and end date validation
- Skipping past reminder times
- Notification permission and scheduling error handling
- Reminder cancellation and synchronization during authentication changes

---

## User Interface & Accessibility

Telehealth provides a clean and consistent interface
with a healthcare-inspired green color palette.

The application includes:

- Light and Dark themes
- Persistent theme preferences
- Consistent navigation icons
- Safe area support
- Configured status bar
- Scrollable forms
- Visual feedback for user actions

## Future Development

Planned improvements include:

- Therapy calendar view
- Extended therapy management features

## Project Status

- Current release: v1.1.0
- Status: Completed
- Android APK: Available
- Tested on a physical Android device
- Recurring therapies: Implemented
- Local notifications: Implemented and tested

## Author

**Palmira Georgieva**

JavaScript Developer | React & React Native

[GitHub Profile](https://github.com/PalmiraGeorgieva)
