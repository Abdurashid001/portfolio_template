# Developer Portfolio & Admin Dashboard

A highly performant, modern, and dark-themed portfolio built specifically for Software Engineers, Backend Developers (Laravel, Django, Yii), and SysAdmins. It includes an integrated **Admin Panel** to manage your projects and view incoming contact messages.

## Features

- **Modern & Responsive UI**: Built with Next.js, Tailwind CSS, Material UI, ShadCN UI, and animated via Framer Motion.
- **Admin Dashboard**: Manage and showcase your featured projects dynamically right from the `/admin` route.
- **Contact Form**: An integrated contact form that saves messages directly to a local, secure SQLite database. 
- **Tech Stack Showcasing**: Beautiful visual indicators mapped to individual projects on the main screen.
- **Dark Mode Native**: Tailored aesthetically for developers.

## Tech Stack

- **Framework**: `React` (Next.js 14 / App Router)
- **Styling**: `Tailwind CSS`, `Material UI`, `Shadcn UI`
- **Database**: `SQLite` (via `Prisma` ORM)
- **Animations**: `Framer Motion`
- **Icons**: `Lucide React` & `React Icons`

## Prerequisites

Before getting started, ensure you have the following installed on your local machine:
- Node.js (v18 or higher)
- npm or yarn

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd portfoliom
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Initialize the Database**
   This project uses Prisma with SQLite. To setup your database schema, run the following commands:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Start the Development Server**
   ```bash
   npm run dev
   ```

5. **Open the Application**
   - Head over to [http://localhost:3000](http://localhost:3000) to view your stunning portfolio.
   - Access your dashboard via [http://localhost:3000/admin](http://localhost:3000/admin) to start uploading projects and reviewing messages!

## Customization
- **Personal Information**: Open `src/app/page.tsx` to quickly modify the Hero section text to fit your exact titles, technologies, and bio.
- **Design Elements**: Theme configurations are mostly governed by Tailwind classes. MUI customizations can be updated in the `darkTheme` object within `src/app/page.tsx`.

## License
Feel free to use and adapt this project for your personal portfolio pages!
