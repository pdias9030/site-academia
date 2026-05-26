# Security Specification & Threat Model

This document outlines the security invariants, validators, and edge-handling policies designed to prevent data poisoning, unauthorized access, and Resource Exhaustion (Denial of Wallet) attacks on our Firestore instance.

## 1. Data Invariants

* **`promotional_emails` Collection**:
  * Unauthenticated users can register interest (Public Create).
  * Update, Delete, List, and Get are strictly forbidden for anonymous/unauthenticated users (Write-Only).
  * Entries must match exactly 6 fields (`name`, `email`, `modality`, `day`, `time`, `timestamp`).
  * Field types must be string with size limits to prevent injection of massive payloads.

* **`gym_bookings` Collection**:
  * Unauthenticated users can submit a trial class reservation (Public Create).
  * Entries must include all mandatory fields (`name`, `email`, `modality`, `day`, `time`, `phone`, `cpf`, `birthDate`, `timestamp`) and optionally `fitnessGoal` and `healthRestrictions` (maximum 11 fields, minimum 9 fields).
  * Field lengths must be bounded (e.g. CPF <= 20 chars, phone <= 30 chars) to block Denial-of-Wallet exploits.

---

## 2. The "Dirty Dozen" Malicious Payloads (Threat Vectors Blocked)

Here are 12 malicious payloads that our security rules must detect and block under all circumstances:

### T1: Ghost Field (Data Poisoning)
* **Target**: `/promotional_emails/test_email_id`
* **Payload**: Includes an unrequested privileged field `isAdmin: true` or `role: "owner"`.
* **Expectation**: `PERMISSION_DENIED` due to strict key verification (`keys().size()`).

### T2: Missing Required Field
* **Target**: `/promotional_emails/test_email_id`
* **Payload**: Missing `name` field.
* **Expectation**: `PERMISSION_DENIED` due to `keys().hasAll(...)`.

### T3: Non-String Value Injection
* **Target**: `/promotional_emails/test_email_id`
* **Payload**: `{"timestamp": 1234567890}` (Number instead of Date string).
* **Expectation**: `PERMISSION_DENIED` because type check ensures field is string.

### T4: Massive Name Overflow (Denial of Wallet)
* **Target**: `/promotional_emails/test_email_id`
* **Payload**: `{"name": "<100KB of random letters>", ...}`
* **Expectation**: `PERMISSION_DENIED` because name exceeds max size constraint (80 chars).

### T5: Invalid Document ID Injection
* **Target**: `/promotional_emails/$SOME_HUGE_JUNK_ID_%2F_INVALID`
* **Payload**: Regular fields, but document ID contains illegal characters or is 10KB.
* **Expectation**: `PERMISSION_DENIED` as `isValidId()` validates the document ID path parameter.

### T6: Gym Booking Unrequested Key Injection
* **Target**: `/gym_bookings/booking_id`
* **Payload**: Injection of a `vipStatus` or `paymentRequired: false` properties.
* **Expectation**: `PERMISSION_DENIED` due to exact key allowed constraints.

### T7: Massive Health Restriction Write
* **Target**: `/gym_bookings/booking_id`
* **Payload**: `{"healthRestrictions": "<1MB base64 block>", ...}`
* **Expectation**: `PERMISSION_DENIED` as restrictions field has strict size limit (200 chars).

### T8: Malformed Email Address Size
* **Target**: `/promotional_emails/test_email_id`
* **Payload**: `{"email": "a", ...}`
* **Expectation**: `PERMISSION_DENIED` because email length is validated is >= 5 characters.

### T9: Unauthorized List Reading (Mailing List Scraping)
* **Action**: `list` on `/promotional_emails` or `/gym_bookings`.
* **Expectation**: `PERMISSION_DENIED` since read operations are disabled.

### T10: Trial Booking Direct Deletion
* **Action**: `delete` on `/gym_bookings/some_user_booking`.
* **Expectation**: `PERMISSION_DENIED` to prevent malicious users from wiping reservation data.

### T11: Trial Booking Modality Spoofing
* **Target**: `/gym_bookings/booking_id`
* **Payload**: `{"modality": 123, ...}`
* **Expectation**: `PERMISSION_DENIED` due to type checking.

### T12: Direct Target Update
* **Action**: `update` on `/promotional_emails/some_email` or `/gym_bookings/some_booking`.
* **Expectation**: `PERMISSION_DENIED` as status is terminal and update operations are strictly forbidden.
