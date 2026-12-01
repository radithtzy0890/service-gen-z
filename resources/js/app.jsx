import '../css/app.css';

import { MotionConfig } from 'framer-motion';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import MainLayout from '@/Layouts/MainLayout';

createRoot(document.getElementById('root')).render(
    <MotionConfig reducedMotion="user">
        <BrowserRouter>
            <MainLayout />
        </BrowserRouter>
    </MotionConfig>,
);
