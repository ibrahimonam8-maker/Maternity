# C.A.R.E Pro - Maternal Emergency Tracking System

A clean and professional web application for tracking maternal health emergencies and special cases like PET (Pre-eclampsia), APH (Antepartum Hemorrhage), and PPH (Postpartum Hemorrhage).

## Features

### 🏠 Dashboard
- Clean, professional interface with green theme
- Key statistics display (High-risk Cases, Upcoming Appointments)
- Quick access action cards for main functions
- Responsive design for mobile and desktop

### 👥 Patient Management
**3-Page Patient Registration Process:**

1. **Bio Data Page**
   - Personal information (First name, Second name, Surname)
   - Contact details (Age, Mobile number)
   - Residence information (County, Sub-county/Physical address)
   - Next of Kin details with relationship information

2. **ANC Profile Page**
   - ANC number and pregnancy details (Parity, Gravida)
   - Important dates (LMP, EDD, GBD)
   - Medical information (Blood group, Serology, Khan, Urine analysis, Hb)

3. **Vitals Page**
   - Vital signs (BP, Temperature, Pulse, Respiratory rate, SPO2, FHR)
   - Presenting symptoms and clinical findings
   - Complete patient assessment

### 📊 Risk Profiling
- Patient risk assessment with multiple risk factors
- Risk level classification (Low, Medium, High, Critical)
- Comprehensive risk factor checklist
- Additional notes for detailed assessment

### 💊 Treatment Protocols
- Pre-defined protocols for common conditions:
  - PET (Pre-eclampsia)
  - APH (Antepartum Hemorrhage)
  - PPH (Postpartum Hemorrhage)
- Expandable protocol system for future additions

### 📄 Referral Forms
- Structured referral documentation
- Patient selection from registered patients
- Urgency level classification
- Detailed referral reasons and notes

### 📅 Appointment Scheduling
- Patient appointment scheduling
- Upcoming appointments display
- Appointment management (Edit/Cancel)
- Reason tracking for follow-ups

## Design Features

- **Color Scheme**: Professional green theme (#4a7c59, #2d5a27) with white backgrounds
- **Typography**: Large, readable fonts with proper hierarchy
- **Layout**: Rounded buttons and card-based design
- **Icons**: Medical-themed Font Awesome icons
- **Responsive**: Mobile-first design that works on all devices
- **Navigation**: Bottom navigation bar with clear icons and labels

## Technical Features

- **Form Validation**: Real-time validation with visual feedback
- **Modal System**: Smooth modal transitions with backdrop blur
- **Keyboard Shortcuts**: ESC to close modals, Ctrl+Enter to submit
- **Auto-calculation**: EDD calculation from LMP date
- **Phone Formatting**: Automatic phone number formatting
- **Loading States**: Visual feedback during form submissions
- **Success/Error Messages**: User-friendly notifications

## Getting Started

### 🌐 **Live Demo**
- **GitHub Pages**: [https://ibrahimonam8-maker.github.io/Maternity/](https://ibrahimonam8-maker.github.io/Maternity/)
- **Repository**: [https://github.com/ibrahimonam8-maker/Maternity](https://github.com/ibrahimonam8-maker/Maternity)

### 💻 **Local Setup**
1. **Clone the Repository**
   ```bash
   git clone https://github.com/ibrahimonam8-maker/Maternity.git
   cd Maternity
   ```

2. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No server setup required - runs entirely in the browser

2. **Navigate the Interface**
   - Use the bottom navigation bar to access different sections
   - Click on action cards on the dashboard for quick access
   - All modals can be closed by clicking the X or pressing ESC

3. **Register a Patient**
   - Click "Register Patient" or use the Patients navigation
   - Fill out all required fields in the Bio Data page
   - Navigate through ANC Profile and Vitals pages
   - Submit when all information is complete

4. **Use Other Features**
   - Risk Profiling: Assess patient risk levels
   - Treatment Protocols: View and manage treatment guidelines
   - Referral Forms: Create patient referrals
   - Appointments: Schedule and manage patient appointments

## File Structure

```
care-pro-app/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Future Enhancements

The application is designed to be easily extensible:

- **Database Integration**: Ready for backend API integration
- **User Authentication**: Framework ready for user login system
- **Data Export**: Can be extended to export patient data
- **Advanced Reporting**: Dashboard can be enhanced with charts and analytics
- **Multi-language Support**: Structure ready for internationalization

## Support

For technical support or feature requests, please refer to the application documentation or contact the development team.

---

**C.A.R.E Pro** - Caring for maternal health with professional precision.
git init
git add .
git commit -m "Initial commit: C.A.R.E Pro Maternal Emergency Tracking System

Features:
- Professional dashboard with green theme
- 3-page patient registration (Bio Data, ANC Profile, Vitals)
- Risk profiling system
- Treatment protocols for PET, APH, PPH
- Referral form management
- Appointment scheduling
- Responsive design for mobile and desktop
- Medical-themed icons and professional UI"
git remote add origin https://github.com/ibrahimonam8-maker/Maternity.git
git branch -M main
git push -u origin main
