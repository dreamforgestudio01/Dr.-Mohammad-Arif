# Dr. Mohammad Arif — MBBS | General Physician Clinic Web Application

Production-grade, animation-rich, dual-role clinic website & real-time queue management system built for Dr. Mohammad Arif in Deoria, UP.

## Features
- **Dual-Role Phone Auth**: `9026465009` unlocks the Admin Management Panel; any other 10-digit number logs in a Patient with their live tracking ticket.
- **Pure Devanagari Hindi / English i18n**: 100% pure Devanagari Hindi (no Hinglish) and clean English.
- **Real-Time Live Queue & Boarding-Pass E-Receipt**: Zomato-style live tracker with auto-calculated wait times, barcode e-ticket, and live multi-tab synchronization.
- **Admin Dashboard**: One-click "NEXT PATIENT" queue promoter, weekly timetable editor, walk-in manager, and CSV data export.
- **Custom Map Pin**: Compact map card linking to Google Maps directions for *Srishti Medical Store, near B.R.D. Inter College, New Colony, Deoria, UP 274001*.

## Vercel Deployment Instructions

1. **Option A: Deploy via Vercel CLI / GitHub**
   - Push this repository to GitHub or upload the zip directly to [Vercel Dashboard](https://vercel.com/new).
   - Vercel automatically detects Next.js settings:
     - **Build Command**: `next build`
     - **Output Directory**: `.next`
     - **Install Command**: `npm install`

2. **Environment Variables**:
   - Refer to `.env.example` to set environment variables in your Vercel Project Settings if wiring a real database or Razorpay payment keys.

3. **Local Development**:
   ```bash
   npm install
   npm run dev
   ```
