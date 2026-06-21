# SWT Lab - Use Case, Test Case and Unit Test Data

Project: Computer Lab Management System  
Scope: Admin portal, Student portal, Spring Boot REST API, mock/in-memory data.

## 1. Actors

| Actor | Description | Main goals |
|---|---|---|
| Student | Người sử dụng phòng máy. | Đăng nhập, xem phòng/máy, đặt phòng, hủy đặt phòng, xem lịch sử đặt phòng, báo cáo sự cố. |
| Admin | Người quản lý phòng máy. | Theo dõi dashboard, quản lý máy tính, quản lý booking, quản lý bảo trì, quản lý sự cố, xem báo cáo phân tích. |
| Backend API | Hệ thống xử lý nghiệp vụ và lưu dữ liệu tạm thời. | Xác thực demo, trả danh sách phòng/máy, tạo/hủy booking, tạo incident. |
| Local Storage | Bộ nhớ trình duyệt dùng cho phiên đăng nhập frontend. | Lưu session đăng nhập tạm thời. |

## 2. Use Case List

### Student Use Cases

| ID | Use case | Priority |
|---|---|---|
| UC-S01 | Đăng nhập | High |
| UC-S02 | Đăng xuất | High |
| UC-S03 | Xem danh sách phòng máy | High |
| UC-S04 | Xem tình trạng phòng/máy | High |
| UC-S05 | Đặt phòng máy | High |
| UC-S06 | Hủy đặt phòng | High |
| UC-S07 | Xem lịch sử đặt phòng | Medium |
| UC-S08 | Báo cáo sự cố máy tính | High |

### Admin Use Cases

| ID | Use case | Priority |
|---|---|---|
| UC-A01 | Đăng nhập | High |
| UC-A02 | Đăng xuất | High |
| UC-A03 | Xem dashboard tổng quan | High |
| UC-A04 | Xem danh sách máy tính | High |
| UC-A05 | Xem chi tiết máy tính | Medium |
| UC-A06 | Quản lý booking | High |
| UC-A07 | Lên lịch bảo trì | Medium |
| UC-A08 | Cập nhật trạng thái bảo trì | Medium |
| UC-A09 | Quản lý sự cố | High |
| UC-A10 | Xem báo cáo/analytics | Medium |

## 3. Use Case Diagram

### PlantUML

```plantuml
@startuml
left to right direction
skinparam packageStyle rectangle

actor Student
actor Admin
actor "Backend API" as API
actor "Local Storage" as LS

rectangle "Computer Lab Management System" {
  usecase "Đăng nhập" as UC_Login
  usecase "Đăng xuất" as UC_Logout

  usecase "Xem danh sách phòng máy" as UC_ViewRooms
  usecase "Xem tình trạng phòng/máy" as UC_ViewStatus
  usecase "Đặt phòng máy" as UC_CreateBooking
  usecase "Hủy đặt phòng" as UC_CancelBooking
  usecase "Xem lịch sử đặt phòng" as UC_ViewHistory
  usecase "Báo cáo sự cố máy tính" as UC_ReportIncident

  usecase "Xem dashboard tổng quan" as UC_Dashboard
  usecase "Xem danh sách máy tính" as UC_ViewComputers
  usecase "Xem chi tiết máy tính" as UC_ComputerDetail
  usecase "Quản lý booking" as UC_ManageBooking
  usecase "Lên lịch bảo trì" as UC_ScheduleMaintenance
  usecase "Cập nhật trạng thái bảo trì" as UC_UpdateMaintenance
  usecase "Quản lý sự cố" as UC_ManageIncident
  usecase "Xem báo cáo/analytics" as UC_Analytics
}

Student --> UC_Login
Student --> UC_Logout
Student --> UC_ViewRooms
Student --> UC_ViewStatus
Student --> UC_CreateBooking
Student --> UC_CancelBooking
Student --> UC_ViewHistory
Student --> UC_ReportIncident

Admin --> UC_Login
Admin --> UC_Logout
Admin --> UC_Dashboard
Admin --> UC_ViewComputers
Admin --> UC_ComputerDetail
Admin --> UC_ManageBooking
Admin --> UC_ScheduleMaintenance
Admin --> UC_UpdateMaintenance
Admin --> UC_ManageIncident
Admin --> UC_Analytics

UC_Login ..> LS : <<include>> save session
UC_Login ..> API : <<include>> authenticate
UC_ViewRooms ..> API : <<include>> get rooms
UC_ViewStatus ..> API : <<include>> get computers
UC_CreateBooking ..> API : <<include>> create booking
UC_CancelBooking ..> API : <<include>> cancel booking
UC_ViewHistory ..> API : <<include>> get bookings
UC_ReportIncident ..> API : <<include>> create incident

UC_CreateBooking ..> UC_ViewStatus : <<include>>
UC_CancelBooking ..> UC_ViewHistory : <<extend>>
UC_ComputerDetail ..> UC_ViewComputers : <<extend>>
UC_UpdateMaintenance ..> UC_ScheduleMaintenance : <<extend>>
@enduml
```

### Mermaid Alternative

```mermaid
flowchart LR
  Student([Student])
  Admin([Admin])
  API([Backend API])

  subgraph System[Computer Lab Management System]
    Login((Đăng nhập))
    Logout((Đăng xuất))
    ViewRooms((Xem phòng máy))
    ViewStatus((Xem tình trạng phòng/máy))
    CreateBooking((Đặt phòng máy))
    CancelBooking((Hủy đặt phòng))
    ViewHistory((Xem lịch sử đặt phòng))
    ReportIncident((Báo cáo sự cố))
    Dashboard((Dashboard admin))
    Computers((Quản lý máy tính))
    Bookings((Quản lý booking))
    Maintenance((Quản lý bảo trì))
    Incidents((Quản lý sự cố))
    Analytics((Báo cáo/analytics))
  end

  Student --> Login
  Student --> Logout
  Student --> ViewRooms
  Student --> ViewStatus
  Student --> CreateBooking
  Student --> CancelBooking
  Student --> ViewHistory
  Student --> ReportIncident

  Admin --> Login
  Admin --> Logout
  Admin --> Dashboard
  Admin --> Computers
  Admin --> Bookings
  Admin --> Maintenance
  Admin --> Incidents
  Admin --> Analytics

  Login -.-> API
  ViewRooms -.-> API
  ViewStatus -.-> API
  CreateBooking -.-> API
  CancelBooking -.-> API
  ReportIncident -.-> API
```

## 4. Use Case Specifications

### UC-S01 - Đăng nhập

| Field | Content |
|---|---|
| Primary actor | Student, Admin |
| Goal | Người dùng đăng nhập vào hệ thống theo đúng role. |
| Preconditions | Người dùng đang ở trang `/login`. |
| Trigger | Người dùng nhập email/password và bấm Sign In. |
| Main flow | 1. Hệ thống hiển thị form login. 2. Người dùng nhập email/password. 3. Hệ thống xác thực tài khoản. 4. Hệ thống lưu session. 5. Nếu role là Student, chuyển đến `/student`; nếu role là Admin, chuyển đến `/dashboard`. |
| Alternative flow | A1. Email/password sai: hệ thống hiển thị thông báo lỗi `Invalid email or password`. |
| Postconditions | Người dùng có session hợp lệ và vào đúng màn hình theo role. |
| Business rules | Admin demo: `admin@labmanager.local/password123`; Student demo: `student@labmanager.local/student123`. |

### UC-S02 - Đăng xuất

| Field | Content |
|---|---|
| Primary actor | Student, Admin |
| Goal | Kết thúc phiên đăng nhập. |
| Preconditions | Người dùng đã đăng nhập. |
| Trigger | Người dùng bấm Sign Out. |
| Main flow | 1. Hệ thống xóa session. 2. Hệ thống chuyển về `/login`. |
| Postconditions | Người dùng không còn truy cập được trang yêu cầu đăng nhập. |

### UC-S03 - Xem danh sách phòng máy

| Field | Content |
|---|---|
| Primary actor | Student |
| Goal | Xem các phòng máy có trong hệ thống. |
| Preconditions | Student đã đăng nhập. |
| Trigger | Student mở trang `/student`. |
| Main flow | 1. Hệ thống lấy danh sách phòng. 2. Hiển thị tên phòng, vị trí, sức chứa, số máy sẵn sàng. |
| Postconditions | Student nhìn thấy danh sách phòng Lab A, Lab B, Lab C, Lab D, Lab E trên frontend hoặc các room seed trong backend. |

### UC-S04 - Xem tình trạng phòng/máy

| Field | Content |
|---|---|
| Primary actor | Student |
| Goal | Biết phòng/máy nào đang sẵn sàng, đã đặt, bảo trì hoặc offline. |
| Preconditions | Student đã đăng nhập và có dữ liệu phòng/máy. |
| Trigger | Student xem card phòng máy trên `/student`. |
| Main flow | 1. Hệ thống tính số máy theo trạng thái. 2. Hiển thị các nhóm Ready, Booked, Service, Offline. 3. Hiển thị danh sách máy trong từng phòng kèm status badge. |
| Postconditions | Student có đủ thông tin để quyết định đặt phòng. |

### UC-S05 - Đặt phòng máy

| Field | Content |
|---|---|
| Primary actor | Student |
| Goal | Tạo lịch đặt phòng máy. |
| Preconditions | Student đã đăng nhập; phòng tồn tại; nhập đủ mục đích, thời gian bắt đầu, thời gian kết thúc. |
| Trigger | Student submit form Book a Lab Room. |
| Main flow | 1. Student chọn phòng. 2. Nhập purpose. 3. Chọn start time và end time. 4. Hệ thống kiểm tra dữ liệu. 5. Hệ thống tạo booking trạng thái `scheduled`. 6. Booking xuất hiện trong Booking History. |
| Alternative flow | A1. Thiếu dữ liệu: không tạo booking. A2. Backend: `endTime <= startTime`, trả `400 BAD_REQUEST`. A3. Backend: trùng lịch cùng phòng, trả `409 CONFLICT`. |
| Postconditions | Booking mới được lưu với status `scheduled`. |
| Business rules | Thời gian kết thúc phải sau thời gian bắt đầu; cùng một phòng không được có booking active bị overlap. |

### UC-S06 - Hủy đặt phòng

| Field | Content |
|---|---|
| Primary actor | Student |
| Goal | Hủy booking đã tạo. |
| Preconditions | Student đã đăng nhập; booking tồn tại; booking thuộc Student; booking đang `scheduled`. |
| Trigger | Student bấm Cancel trong Booking History. |
| Main flow | 1. Hệ thống xác định booking. 2. Hệ thống cập nhật trạng thái booking thành `cancelled`. 3. Giao diện cập nhật badge Cancelled. |
| Alternative flow | A1. Backend: booking không tồn tại, trả `404 NOT_FOUND`. A2. Backend: booking của Student khác, trả `403 FORBIDDEN`. |
| Postconditions | Booking không còn được xem là lịch đặt active. |

### UC-S07 - Xem lịch sử đặt phòng

| Field | Content |
|---|---|
| Primary actor | Student |
| Goal | Xem các booking của bản thân. |
| Preconditions | Student đã đăng nhập. |
| Trigger | Student mở khu vực Booking History. |
| Main flow | 1. Hệ thống lọc booking theo tên/id Student. 2. Hiển thị phòng, mục đích, thời gian, trạng thái. 3. Với booking `scheduled`, hiển thị nút Cancel. |
| Postconditions | Student theo dõi được lịch sử booking. |

### UC-S08 - Báo cáo sự cố máy tính

| Field | Content |
|---|---|
| Primary actor | Student |
| Goal | Gửi báo cáo sự cố máy tính cho quản trị viên. |
| Preconditions | Student đã đăng nhập; phòng và máy tồn tại; nhập đủ title, severity, description. |
| Trigger | Student submit form Report Computer Incident. |
| Main flow | 1. Student chọn phòng. 2. Chọn máy tính. 3. Nhập title, severity, description. 4. Hệ thống tạo incident trạng thái `open`. |
| Alternative flow | A1. Thiếu dữ liệu: không tạo incident. A2. Backend: phòng không tồn tại, trả `404 NOT_FOUND`. |
| Postconditions | Incident mới có status `open` và `reportedBy` là Student. |

### UC-A03 - Xem dashboard tổng quan

| Field | Content |
|---|---|
| Primary actor | Admin |
| Goal | Xem nhanh tình trạng hệ thống phòng máy. |
| Preconditions | Admin đã đăng nhập. |
| Trigger | Admin mở `/dashboard`. |
| Main flow | 1. Hệ thống tính tổng máy, máy operational, maintenance, offline, active bookings, open incidents. 2. Hiển thị metric card, chart, recent bookings/incidents. |
| Postconditions | Admin nắm được tình trạng tổng quan. |

### UC-A04 - Xem danh sách máy tính

| Field | Content |
|---|---|
| Primary actor | Admin |
| Goal | Theo dõi inventory máy tính. |
| Preconditions | Admin đã đăng nhập. |
| Trigger | Admin mở `/computers`. |
| Main flow | 1. Hệ thống hiển thị bảng máy. 2. Admin lọc theo trạng thái. 3. Admin bấm Details để xem chi tiết. |
| Postconditions | Admin xem được thông tin asset tag, spec, location, OS, status. |

### UC-A06 - Quản lý booking

| Field | Content |
|---|---|
| Primary actor | Admin |
| Goal | Xem và cập nhật trạng thái booking. |
| Preconditions | Admin đã đăng nhập. |
| Trigger | Admin mở `/bookings`. |
| Main flow | 1. Hệ thống hiển thị danh sách booking. 2. Admin lọc theo status. 3. Admin tạo booking mới hoặc cancel/complete booking theo trạng thái. |
| Postconditions | Booking được tạo hoặc cập nhật trạng thái. |

### UC-A07/UC-A08 - Quản lý bảo trì

| Field | Content |
|---|---|
| Primary actor | Admin |
| Goal | Lên lịch và cập nhật trạng thái bảo trì. |
| Preconditions | Admin đã đăng nhập; máy tính tồn tại. |
| Trigger | Admin mở `/maintenance`. |
| Main flow | 1. Hệ thống hiển thị maintenance records. 2. Admin tạo lịch bảo trì. 3. Admin chuyển `scheduled` sang `in-progress`. 4. Admin chuyển `in-progress` sang `completed`. |
| Postconditions | Maintenance record được lưu/cập nhật; nếu completed thì có end date. |

### UC-A09 - Quản lý sự cố

| Field | Content |
|---|---|
| Primary actor | Admin |
| Goal | Theo dõi và xử lý sự cố. |
| Preconditions | Admin đã đăng nhập. |
| Trigger | Admin mở `/incidents`. |
| Main flow | 1. Hệ thống hiển thị severity summary. 2. Admin lọc incident theo status. 3. Admin assign incident `open` sang `in-progress`. 4. Admin resolve incident `in-progress` sang `resolved`. |
| Postconditions | Incident được cập nhật trạng thái xử lý. |

### UC-A10 - Xem báo cáo/analytics

| Field | Content |
|---|---|
| Primary actor | Admin |
| Goal | Xem dữ liệu phân tích về booking, maintenance, incident và system health. |
| Preconditions | Admin đã đăng nhập. |
| Trigger | Admin mở `/analytics`. |
| Main flow | 1. Hệ thống tính KPI. 2. Hiển thị chart booking trend, maintenance type, incident severity, system health. |
| Postconditions | Admin có dữ liệu hỗ trợ quản lý. |

## 5. Test Data for Lab 1 Test Cases

### Accounts

| ID | Email | Password | Role | Expected route |
|---|---|---|---|---|
| ACC-01 | `admin@labmanager.local` | `password123` | Admin | `/dashboard` |
| ACC-02 | `student@labmanager.local` | `student123` | Student | `/student` |
| ACC-03 | `student@labmanager.local` | `wrong123` | Invalid | Stay `/login`, show error |

### Rooms and Computers

| ID | Room | Location | Example computer | Example status |
|---|---|---|---|---|
| ROOM-01 | Lab A | Building 1 - Floor 2 | comp-001 | operational |
| ROOM-02 | Lab B | Building 1 - Floor 3 | comp-101 | operational |
| ROOM-03 | Lab C | Building 2 - Floor 1 | comp-201 | operational |

### Booking Input Data

| ID | Student | Room | Purpose | Start time | End time | Expected |
|---|---|---|---|---|---|---|
| BOOK-D01 | Student User | room-a | Programming Assignment | 2026-07-01T08:00 | 2026-07-01T10:00 | Valid booking |
| BOOK-D02 | Student User | room-a | Database Project | 2026-07-01T10:00 | 2026-07-01T09:00 | Invalid time |
| BOOK-D03 | Student User | room-a | ML Training | 2026-07-01T08:30 | 2026-07-01T09:30 | Overlap if BOOK-D01 exists |
| BOOK-D04 | Other Student | room-a | Web Development | 2026-07-01T11:00 | 2026-07-01T12:00 | Valid but cannot be cancelled by Student User |

### Incident Input Data

| ID | Room | Computer | Title | Severity | Description | Expected |
|---|---|---|---|---|---|---|
| INC-D01 | room-a | comp-001 | Keyboard not working | medium | Several keys do not respond | Incident open |
| INC-D02 | room-b | comp-103 | Computer cannot boot | high | Power is on but OS does not start | Incident open |
| INC-D03 | room-x | comp-999 | Unknown room incident | low | Invalid room | 404 on backend |

## 6. Functional Test Cases - Lab 1

| TC ID | Related UC | Test objective | Preconditions | Steps | Expected result |
|---|---|---|---|---|---|
| TC-LOGIN-01 | UC-S01 | Student login successfully | User at `/login` | 1. Enter ACC-02. 2. Click Sign In. | Redirect to `/student`; Student Portal is shown. |
| TC-LOGIN-02 | UC-A01 | Admin login successfully | User at `/login` | 1. Enter ACC-01. 2. Click Sign In. | Redirect to `/dashboard`; dashboard metrics are shown. |
| TC-LOGIN-03 | UC-S01 | Login fails with wrong password | User at `/login` | 1. Enter ACC-03. 2. Click Sign In. | Error message is displayed; user stays on login page. |
| TC-AUTH-01 | UC-S01 | Student cannot access admin pages | Student logged in | 1. Navigate to `/dashboard`. | System redirects Student back to `/student`. |
| TC-STUDENT-ROOM-01 | UC-S03 | View room list | Student logged in | 1. Open `/student`. | Lab room cards are visible with name, location, ready count. |
| TC-STUDENT-STATUS-01 | UC-S04 | View computer statuses | Student logged in | 1. Open `/student`. 2. Check room card. | Computers show status badges: Operational/Reserved/Maintenance/Offline. |
| TC-BOOKING-01 | UC-S05 | Create valid booking | Student logged in | 1. Select Lab A. 2. Use BOOK-D01. 3. Submit. | New booking appears in Booking History with status Scheduled. |
| TC-BOOKING-02 | UC-S05 | Missing purpose is rejected by UI | Student logged in | 1. Select room. 2. Leave purpose blank. 3. Submit. | Booking is not created. |
| TC-BOOKING-03 | UC-S05 | Backend rejects invalid time | Backend running | 1. POST `/api/bookings` with BOOK-D02. | HTTP 400, message says end time must be after start time. |
| TC-BOOKING-04 | UC-S05 | Backend rejects overlapping booking | BOOK-D01 already exists | 1. POST `/api/bookings` with BOOK-D03. | HTTP 409, overlap message returned. |
| TC-CANCEL-01 | UC-S06 | Student cancels scheduled booking | Student has scheduled booking | 1. Click Cancel on booking. | Booking status becomes Cancelled. |
| TC-CANCEL-02 | UC-S06 | Backend blocks cancelling another student's booking | BOOK-D04 exists | 1. PATCH `/api/bookings/{id}/cancel?studentId=student-001`. | HTTP 403. |
| TC-HISTORY-01 | UC-S07 | Student views booking history | Student logged in and has booking | 1. Open `/student`. 2. Scroll to Booking History. | History table lists own bookings. |
| TC-INCIDENT-01 | UC-S08 | Student reports incident successfully | Student logged in | 1. Use INC-D01. 2. Submit report. | Incident is created with status Open. |
| TC-INCIDENT-02 | UC-S08 | Missing incident computer is rejected by UI | Student logged in | 1. Fill title/description but no computer. 2. Submit. | Incident is not created. |
| TC-INCIDENT-03 | UC-S08 | Backend rejects invalid room | Backend running | 1. POST `/api/incidents` with INC-D03. | HTTP 404. |
| TC-ADMIN-COMP-01 | UC-A04 | Admin filters computers by status | Admin logged in | 1. Open `/computers`. 2. Click Maintenance filter. | Only maintenance computers are listed. |
| TC-ADMIN-BOOK-01 | UC-A06 | Admin cancels scheduled booking | Admin logged in, booking scheduled | 1. Open `/bookings`. 2. Click Cancel. | Booking status becomes Cancelled. |
| TC-ADMIN-MAINT-01 | UC-A08 | Admin completes maintenance | Admin logged in, maintenance in-progress | 1. Open `/maintenance`. 2. Click Complete. | Maintenance status becomes Completed. |
| TC-ADMIN-INC-01 | UC-A09 | Admin resolves incident | Admin logged in, incident in-progress | 1. Open `/incidents`. 2. Click Resolve. | Incident status becomes Resolved. |

## 7. API Test Cases

| API TC ID | Endpoint | Method | Input | Expected |
|---|---|---|---|---|
| API-LOGIN-01 | `/api/auth/login` | POST | ACC-01 JSON | 200, role `ADMIN`, token returned |
| API-LOGIN-02 | `/api/auth/login` | POST | ACC-02 JSON | 200, role `STUDENT`, token returned |
| API-LOGIN-03 | `/api/auth/login` | POST | wrong password | 401 |
| API-ROOM-01 | `/api/rooms` | GET | none | 200, room list not empty |
| API-ROOM-02 | `/api/rooms/room-a/computers` | GET | none | 200, computer list not empty |
| API-BOOK-01 | `/api/bookings` | POST | BOOK-D01 | 200, status `SCHEDULED` |
| API-BOOK-02 | `/api/bookings` | POST | BOOK-D02 | 400 |
| API-BOOK-03 | `/api/bookings` | POST | BOOK-D03 after BOOK-D01 | 409 |
| API-CANCEL-01 | `/api/bookings/{id}/cancel?studentId=student-001` | PATCH | booking of student-001 | 200, status `CANCELLED` |
| API-CANCEL-02 | `/api/bookings/{id}/cancel?studentId=student-002` | PATCH | booking of student-001 | 403 |
| API-INC-01 | `/api/incidents` | POST | INC-D01 | 200, status `OPEN` |
| API-INC-02 | `/api/incidents` | POST | INC-D03 | 404 |

## 8. Unit Test Plan for SWT Lab

### Backend Unit Tests - Recommended

Target class: `LabDataService`

| Unit TC ID | Method | Scenario | Input | Expected assertion |
|---|---|---|---|---|
| UT-SVC-ROOM-01 | `getRooms()` | Seed data loaded | none | list size > 0 |
| UT-SVC-ROOM-02 | `getRoom(id)` | Existing room | `room-a` | returned id equals `room-a` |
| UT-SVC-ROOM-03 | `getRoom(id)` | Missing room | `room-x` | throws `ResponseStatusException` with 404 |
| UT-SVC-BOOK-01 | `createBooking()` | Valid booking | BOOK-D01 | status is `SCHEDULED`, roomName is set |
| UT-SVC-BOOK-02 | `createBooking()` | Invalid time | BOOK-D02 | throws 400 |
| UT-SVC-BOOK-03 | `createBooking()` | Overlap booking | BOOK-D01 then BOOK-D03 | throws 409 |
| UT-SVC-CANCEL-01 | `cancelBooking()` | Owner cancels booking | booking id + `student-001` | status is `CANCELLED` |
| UT-SVC-CANCEL-02 | `cancelBooking()` | Other student cancels booking | booking id + `student-002` | throws 403 |
| UT-SVC-CANCEL-03 | `cancelBooking()` | Missing booking | `book-x` | throws 404 |
| UT-SVC-INC-01 | `createIncident()` | Valid incident | INC-D01 | status is `OPEN`, reportedBy preserved |
| UT-SVC-INC-02 | `createIncident()` | Invalid room | INC-D03 | throws 404 |

Target class: `AuthController`

| Unit TC ID | Method | Scenario | Input | Expected assertion |
|---|---|---|---|---|
| UT-AUTH-01 | `login()` | Admin credential | ACC-01 | role is `ADMIN` |
| UT-AUTH-02 | `login()` | Student credential | ACC-02 | role is `STUDENT` |
| UT-AUTH-03 | `login()` | Wrong password | ACC-03 | throws 401 |

### Example JUnit 5 Skeleton

```java
package com.labmanager.api.service;

import static org.junit.jupiter.api.Assertions.*;

import com.labmanager.api.dto.CreateBookingRequest;
import com.labmanager.api.dto.CreateIncidentRequest;
import com.labmanager.api.model.Booking;
import com.labmanager.api.model.BookingStatus;
import com.labmanager.api.model.Incident;
import com.labmanager.api.model.IncidentSeverity;
import com.labmanager.api.model.IncidentStatus;
import java.time.LocalDateTime;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

class LabDataServiceTest {
  private LabDataService service;

  @BeforeEach
  void setUp() {
    service = new LabDataService();
  }

  @Test
  void createBooking_withValidTime_returnsScheduledBooking() {
    CreateBookingRequest request = new CreateBookingRequest(
        "room-a",
        "student-001",
        "Student User",
        "Programming Assignment",
        LocalDateTime.of(2026, 7, 1, 8, 0),
        LocalDateTime.of(2026, 7, 1, 10, 0));

    Booking booking = service.createBooking(request);

    assertEquals("room-a", booking.roomId());
    assertEquals(BookingStatus.SCHEDULED, booking.status());
    assertNotNull(booking.id());
  }

  @Test
  void createBooking_whenEndBeforeStart_throwsBadRequest() {
    CreateBookingRequest request = new CreateBookingRequest(
        "room-a",
        "student-001",
        "Student User",
        "Database Project",
        LocalDateTime.of(2026, 7, 1, 10, 0),
        LocalDateTime.of(2026, 7, 1, 9, 0));

    ResponseStatusException ex = assertThrows(
        ResponseStatusException.class,
        () -> service.createBooking(request));

    assertEquals(400, ex.getStatusCode().value());
  }

  @Test
  void createBooking_whenOverlapped_throwsConflict() {
    service.createBooking(new CreateBookingRequest(
        "room-a",
        "student-001",
        "Student User",
        "Programming Assignment",
        LocalDateTime.of(2026, 7, 1, 8, 0),
        LocalDateTime.of(2026, 7, 1, 10, 0)));

    CreateBookingRequest overlap = new CreateBookingRequest(
        "room-a",
        "student-001",
        "Student User",
        "ML Training",
        LocalDateTime.of(2026, 7, 1, 8, 30),
        LocalDateTime.of(2026, 7, 1, 9, 30));

    ResponseStatusException ex = assertThrows(
        ResponseStatusException.class,
        () -> service.createBooking(overlap));

    assertEquals(409, ex.getStatusCode().value());
  }

  @Test
  void createIncident_withValidInput_returnsOpenIncident() {
    CreateIncidentRequest request = new CreateIncidentRequest(
        "room-a",
        "comp-001",
        "Keyboard not working",
        "Several keys do not respond",
        IncidentSeverity.MEDIUM,
        "Student User");

    Incident incident = service.createIncident(request);

    assertEquals(IncidentStatus.OPEN, incident.status());
    assertEquals("Student User", incident.reportedBy());
  }
}
```

### Frontend Unit Tests - Optional

If the class requires frontend unit tests, prioritize these functions/behaviors:

| Unit TC ID | Target | Scenario | Expected assertion |
|---|---|---|---|
| UT-FE-AUTH-01 | `AuthProvider.login` | Student credentials | session user role is `student`; redirect target should be `/student` |
| UT-FE-AUTH-02 | `AuthProvider.login` | Admin credentials | session user role is `admin`; redirect target should be `/dashboard` |
| UT-FE-LAB-01 | `getRoomAvailability` | Room has mixed computer status | counts total/operational/reserved/maintenance/offline correctly |
| UT-FE-LAB-02 | `createRoomBooking` | Valid booking | new booking inserted at top with status `scheduled` |
| UT-FE-LAB-03 | `cancelBooking` | Existing scheduled booking | booking status becomes `cancelled` |
| UT-FE-LAB-04 | `createIncident` | Valid incident data | new incident inserted with status `open` |

## 9. Traceability Matrix

| Use case | Functional test cases | Unit/API test cases |
|---|---|---|
| UC-S01 Login | TC-LOGIN-01, TC-LOGIN-02, TC-LOGIN-03 | UT-AUTH-01, UT-AUTH-02, UT-AUTH-03, API-LOGIN-01..03 |
| UC-S03 View rooms | TC-STUDENT-ROOM-01 | UT-SVC-ROOM-01, UT-SVC-ROOM-02, API-ROOM-01 |
| UC-S04 View status | TC-STUDENT-STATUS-01 | UT-FE-LAB-01, API-ROOM-02 |
| UC-S05 Create booking | TC-BOOKING-01..04 | UT-SVC-BOOK-01..03, API-BOOK-01..03 |
| UC-S06 Cancel booking | TC-CANCEL-01, TC-CANCEL-02 | UT-SVC-CANCEL-01..03, API-CANCEL-01..02 |
| UC-S07 Booking history | TC-HISTORY-01 | API booking list |
| UC-S08 Report incident | TC-INCIDENT-01..03 | UT-SVC-INC-01..02, API-INC-01..02 |
| UC-A04 View computers | TC-ADMIN-COMP-01 | frontend table/filter behavior |
| UC-A06 Manage booking | TC-ADMIN-BOOK-01 | booking status update behavior |
| UC-A08 Manage maintenance | TC-ADMIN-MAINT-01 | maintenance status update behavior |
| UC-A09 Manage incidents | TC-ADMIN-INC-01 | incident status update behavior |

## 10. Notes for SWT Submission

- Lab 1 functional test cases should focus on user-visible behavior: login, role routing, room/status view, booking, cancel booking, history, incident report.
- Unit tests should focus on deterministic business rules in backend service: invalid time, overlap booking, owner-only cancellation, room not found, incident creation.
- Current backend uses in-memory data, so each unit test should create a new `LabDataService` instance in `@BeforeEach` to avoid test pollution.
- Current frontend still uses mock context for UI behavior. Backend API exists separately and can be integrated later.
