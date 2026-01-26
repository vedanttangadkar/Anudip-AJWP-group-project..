# Admin Dashboard Guide

## Admin Login

### Access Points:
1. **Sign In Page** - Go to `/signin` and click "Are you an administrator? Log in here" at the bottom
2. **Direct URL** - Visit `/admin-login` directly

### Admin Credentials:
```
Email: admin@oxipure.com
Password: admin123456

OR

Email: admin@example.com
Password: securepass123
```

---

## Admin Dashboard Overview

After successful login, you'll be directed to the **Admin Dashboard** at `/admin`

### Dashboard Features:

#### 1. **Main Dashboard** (`/admin`)
- **Statistics Cards:**
  - Total Users: 2,345
  - Total Products: 16
  - Total Orders: 1,234
  - Revenue: ₹45,67,890
  
- **Recent Orders** - View last 5 orders with customer name, product, amount, status, and date
- **Pending Bills** - View bills awaiting payment with quick send options

#### 2. **Users Management** (`/admin/users`)
- View all registered users
- Search users by name or email
- View user details (name, email, phone, registration date)
- Block/unblock users
- View user activity and orders

#### 3. **Products Management** (`/admin/products`)
**Add New Products:**
- Upload product image (drag & drop or click to upload)
- Fill product details:
  - Product Name
  - Tagline
  - Description
  - Selling Price (INR)
  - Original Price (MRP)
  - Stock Quantity
  - Category (Home/Premium/Commercial)
  - Badge (Best Seller/Premium/New/Special/etc.)
  - Product Features (add multiple)
  - Technical Specifications:
    - Technology
    - Purification Stages
    - Capacity
    - Storage Tank
    - TDS Range
    - Power Consumption
    - Warranty

**Edit Products:**
- Click "Edit Product" to modify existing product
- Update prices anytime
- Change stock status
- Replace product image
- Update all specifications

**Delete Products:**
- Click "Delete Product" with confirmation dialog

**View Product Details:**
- Click "View Details" to see full product information

#### 4. **Bills & Invoices** (`/admin/bills`)
**Create New Bills:**
- Select customer from dropdown
- Enter bill amount and details
- Add items to bill
- Preview before saving

**Send Bills to Customer:**
- Select bill from list
- Enter customer phone number
- Choose send method (WhatsApp/SMS)
- Preview message
- Send directly to customer phone

**Bill Management:**
- View all bills (Paid/Pending/Overdue status)
- Download bill as PDF
- Mark bills as paid
- Send payment reminders
- Print bills

#### 5. **Settings** (`/admin/settings`)
- Notification Preferences
- WhatsApp Integration Settings
- SMS Gateway Configuration
- Email Settings
- Business Information
- Tax Settings

---

## Sidebar Navigation

The admin dashboard has a responsive sidebar with the following menu items:

- **Dashboard** - Main overview and statistics
- **Users** - Manage customer accounts
- **Products** - Manage inventory and product catalog
- **Bills & Invoices** - Financial management and customer billing
- **Settings** - System configuration and preferences

---

## Key Features

### Product Management:
✓ Add unlimited products with images
✓ Set and update prices dynamically
✓ Manage stock levels
✓ Add detailed specifications
✓ Categorize products
✓ Edit or delete any product

### Bill Management:
✓ Create professional invoices
✓ Send bills directly to customer phone
✓ Download bills as PDF
✓ Track payment status
✓ Send payment reminders

### User Management:
✓ View all registered users
✓ Search and filter users
✓ View user purchase history
✓ Block/unblock accounts

### Dashboard Analytics:
✓ Real-time statistics
✓ Revenue tracking
✓ Order monitoring
✓ Pending bills overview

---

## Admin Session

- **Login:** Enter credentials at `/admin-login`
- **Duration:** Session persists in browser local storage
- **Logout:** Click profile dropdown and select "Logout"
- **Security:** Admin authentication is separate from regular user login

---

## For Production:

⚠️ **Important:** In production environment:
1. Replace hardcoded credentials with backend database verification
2. Implement JWT or OAuth authentication
3. Add role-based access control
4. Enable HTTPS
5. Implement rate limiting on login attempts
6. Add two-factor authentication
7. Use secure password hashing (bcrypt)
8. Add audit logging for admin actions

---

## Troubleshooting

**Can't login:**
- Verify email and password are correct
- Check browser console for errors
- Clear browser cache and try again

**Dashboard not loading:**
- Check if you're logged in as admin
- Verify browser supports localStorage
- Try incognito/private mode

**Product images not uploading:**
- Check file size (recommend < 5MB)
- Use supported formats: JPG, PNG, WebP
- Verify folder permissions

---

Created: January 2026
Last Updated: January 26, 2026
