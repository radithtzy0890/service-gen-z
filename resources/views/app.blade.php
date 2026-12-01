<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="description" content="Service Gen Z — Workshop perbaikan Smartphone, Laptop/PC, Kulkas, Mesin Cuci, TV, dan Elektronik Umum di Bekasi Utara. Service cepat, cek jujur, bergaransi.">

        <title inertia>{{ config('app.name', 'Service Gen Z') }}</title>

        <!-- Google Fonts: Plus Jakarta Sans & Inter -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased bg-[#F8FAFC] text-[#0F172A] selection:bg-sky-500/20 selection:text-sky-900">
        @inertia
    </body>
</html>
