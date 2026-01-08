/**
 * Face Recognition Attendance System - API Home Template
 * Ultra-Modern Design with Interactive Features
 * Created by Aayush Vaghela (@AAYUSH412)
 * Version: 2.0.0 - January 2026
 */

const hometemplate = () => {
  const currentYear = new Date().getFullYear();
  const serverTime = new Date().toLocaleString('en-US', {
    timeZone: 'UTC',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short'
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Face Recognition Attendance System API - Next-generation attendance management powered by AI and facial recognition">
    <meta name="author" content="Aayush Vaghela">
    <meta name="keywords" content="face recognition, attendance, API, AI, machine learning, Node.js, Express, MongoDB">
    <meta property="og:title" content="Face Recognition Attendance System API">
    <meta property="og:description" content="Secure, scalable, and intelligent attendance management system">
    <meta property="og:type" content="website">
    <meta name="theme-color" content="#667eea">
    <title>🎯 Face Recognition Attendance System API</title>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎯</text></svg>">
    <style>
        /* ==================== CSS RESET & BASE STYLES ==================== */
        *, *::before, *::after {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            /* Primary Colors */
            --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            --success-gradient: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
            --warning-gradient: linear-gradient(135deg, #f2994a 0%, #f2c94c 100%);
            
            /* Solid Colors */
            --primary: #667eea;
            --secondary: #764ba2;
            --success: #11998e;
            --warning: #f2994a;
            --error: #ef4444;
            
            /* Text Colors */
            --text-primary: #1a202c;
            --text-secondary: #4a5568;
            --text-light: #718096;
            --text-white: #ffffff;
            
            /* Background Colors */
            --bg-primary: #ffffff;
            --bg-secondary: #f7fafc;
            --bg-card: rgba(255, 255, 255, 0.95);
            --bg-overlay: rgba(255, 255, 255, 0.1);
            
            /* Shadows */
            --shadow-xs: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
            --shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
            --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            --shadow-glow: 0 0 20px rgba(102, 126, 234, 0.4);
            
            /* Radius */
            --radius-sm: 8px;
            --radius-md: 12px;
            --radius-lg: 16px;
            --radius-xl: 24px;
            --radius-full: 9999px;
            
            /* Spacing */
            --space-xs: 4px;
            --space-sm: 8px;
            --space-md: 16px;
            --space-lg: 24px;
            --space-xl: 32px;
            --space-2xl: 48px;
            
            /* Transitions */
            --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
            --transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
            --transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (prefers-color-scheme: dark) {
            :root {
                --text-primary: #f7fafc;
                --text-secondary: #e2e8f0;
                --text-light: #cbd5e0;
                --bg-primary: #1a202c;
                --bg-secondary: #2d3748;
                --bg-card: rgba(45, 55, 72, 0.95);
            }
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif;
            line-height: 1.6;
            color: var(--text-primary);
            background: var(--primary-gradient);
            min-height: 100vh;
            overflow-x: hidden;
            position: relative;
        }

        /* ==================== ANIMATED BACKGROUND ==================== */
        .animated-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            overflow: hidden;
            pointer-events: none;
        }

        .animated-bg::before {
            content: '';
            position: absolute;
            width: 200%;
            height: 200%;
            background: 
                radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 40% 20%, rgba(240, 147, 251, 0.1) 0%, transparent 50%);
            animation: float-bg 20s ease-in-out infinite;
        }

        @keyframes float-bg {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            33% { transform: translate(30px, -30px) rotate(120deg); }
            66% { transform: translate(-20px, 20px) rotate(240deg); }
        }

        .particles {
            position: absolute;
            width: 100%;
            height: 100%;
        }

        .particle {
            position: absolute;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            animation: float-particles linear infinite;
        }

        @keyframes float-particles {
            0% {
                transform: translateY(100vh) scale(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) scale(1);
                opacity: 0;
            }
        }

        /* ==================== MAIN CONTAINER ==================== */
        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: var(--space-lg);
            position: relative;
            z-index: 1;
        }

        /* ==================== HEADER ==================== */
        .header {
            background: var(--bg-card);
            border-radius: var(--radius-xl);
            padding: var(--space-2xl) var(--space-xl);
            margin-bottom: var(--space-2xl);
            box-shadow: var(--shadow-2xl);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            position: relative;
            overflow: hidden;
            text-align: center;
        }

        .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 5px;
            background: var(--primary-gradient);
        }

        .header-badge {
            display: inline-flex;
            align-items: center;
            gap: var(--space-sm);
            background: var(--primary-gradient);
            color: var(--text-white);
            padding: var(--space-sm) var(--space-lg);
            border-radius: var(--radius-full);
            font-weight: 700;
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: var(--space-lg);
            animation: float-badge 3s ease-in-out infinite;
        }

        @keyframes float-badge {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }

        .header h1 {
            font-size: clamp(2rem, 5vw, 3.5rem);
            font-weight: 900;
            margin-bottom: var(--space-md);
            background: var(--primary-gradient);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            line-height: 1.2;
        }

        .header .subtitle {
            font-size: clamp(1rem, 2.5vw, 1.25rem);
            color: var(--text-secondary);
            max-width: 800px;
            margin: 0 auto var(--space-xl);
            line-height: 1.7;
        }

        .status-indicator {
            display: inline-flex;
            align-items: center;
            gap: var(--space-md);
            background: rgba(17, 153, 142, 0.1);
            padding: var(--space-md) var(--space-xl);
            border-radius: var(--radius-full);
            border: 2px solid var(--success);
            margin-top: var(--space-lg);
        }

        .pulse-dot {
            width: 14px;
            height: 14px;
            background: var(--success);
            border-radius: 50%;
            position: relative;
            animation: pulse 2s ease-in-out infinite;
        }

        .pulse-dot::before {
            content: '';
            position: absolute;
            top: -4px;
            left: -4px;
            right: -4px;
            bottom: -4px;
            background: var(--success);
            border-radius: 50%;
            opacity: 0.3;
            animation: pulse-ring 2s ease-in-out infinite;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.1); }
        }

        @keyframes pulse-ring {
            0% { transform: scale(1); opacity: 0.3; }
            100% { transform: scale(1.5); opacity: 0; }
        }

        .status-text {
            font-weight: 700;
            color: var(--success);
            font-size: 1rem;
        }

        /* ==================== NAVIGATION ==================== */
        .nav-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: var(--space-md);
            margin-top: var(--space-xl);
        }

        .nav-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-sm);
            padding: var(--space-md) var(--space-lg);
            background: var(--bg-overlay);
            border: 2px solid rgba(255, 255, 255, 0.2);
            border-radius: var(--radius-md);
            color: var(--text-primary);
            text-decoration: none;
            font-weight: 600;
            transition: all var(--transition-base);
            backdrop-filter: blur(10px);
        }

        .nav-btn:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-3px);
            box-shadow: var(--shadow-lg);
        }

        .nav-btn span:first-child {
            font-size: 1.5rem;
        }

        /* ==================== QUICK STATS ==================== */
        .quick-stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: var(--space-lg);
            margin-bottom: var(--space-2xl);
        }

        .stat-card {
            background: var(--bg-card);
            padding: var(--space-xl);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            text-align: center;
            transition: all var(--transition-base);
            position: relative;
            overflow: hidden;
        }

        .stat-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: var(--primary-gradient);
            transform: scaleX(0);
            transition: transform var(--transition-base);
        }

        .stat-card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: var(--shadow-2xl);
        }

        .stat-card:hover::before {
            transform: scaleX(1);
        }

        .stat-icon {
            font-size: 3rem;
            margin-bottom: var(--space-md);
            display: block;
        }

        .stat-number {
            font-size: 2.5rem;
            font-weight: 900;
            background: var(--primary-gradient);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            display: block;
            margin-bottom: var(--space-xs);
        }

        .stat-label {
            color: var(--text-secondary);
            font-weight: 600;
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        /* ==================== CARDS GRID ==================== */
        .cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
            gap: var(--space-xl);
            margin-bottom: var(--space-2xl);
        }

        .api-card {
            background: var(--bg-card);
            border-radius: var(--radius-lg);
            padding: var(--space-xl);
            box-shadow: var(--shadow-lg);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all var(--transition-base);
            position: relative;
            overflow: hidden;
            margin-bottom:10px
        }

        .api-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: var(--primary-gradient);
            transform: scaleX(0);
            transform-origin: left;
            transition: transform var(--transition-base);
        }

        .api-card:hover {
            transform: translateY(-8px);
            box-shadow: var(--shadow-2xl), var(--shadow-glow);
        }

        .api-card:hover::before {
            transform: scaleX(1);
        }

        .card-header {
            display: flex;
            align-items: center;
            gap: var(--space-md);
            margin-bottom: var(--space-xl);
        }

        .card-icon {
            width: 56px;
            height: 56px;
            background: var(--primary-gradient);
            border-radius: var(--radius-md);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.75rem;
            flex-shrink: 0;
            box-shadow: var(--shadow-md);
        }

        .card-title {
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--text-primary);
        }

        /* ==================== ENDPOINTS ==================== */
        .endpoint {
            background: rgba(102, 126, 234, 0.05);
            padding: var(--space-md);
            border-radius: var(--radius-sm);
            margin-bottom: var(--space-md);
            border-left: 4px solid var(--primary);
            transition: all var(--transition-base);
            cursor: pointer;
        }

        .endpoint:hover {
            background: rgba(102, 126, 234, 0.1);
            transform: translateX(8px);
            box-shadow: var(--shadow-md);
        }

        .endpoint-header {
            display: flex;
            align-items: center;
            gap: var(--space-md);
            flex-wrap: wrap;
        }

        .method-badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 4px 12px;
            border-radius: 6px;
            font-weight: 800;
            font-size: 0.75rem;
            font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
            letter-spacing: 0.5px;
            min-width: 60px;
            text-transform: uppercase;
        }

        .method-get { background: linear-gradient(135deg, #11998e, #38ef7d); color: white; }
        .method-post { background: linear-gradient(135deg, #f2994a, #f2c94c); color: white; }
        .method-put { background: linear-gradient(135deg, #667eea, #764ba2); color: white; }
        .method-patch { background: linear-gradient(135deg, #a8edea, #fed6e3); color: #333; }
        .method-delete { background: linear-gradient(135deg, #ef4444, #f87171); color: white; }

        .endpoint-path {
            font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
            font-weight: 600;
            font-size: 0.95rem;
            color: var(--primary);
            background: rgba(102, 126, 234, 0.1);
            padding: 4px 8px;
            border-radius: 4px;
        }

        .endpoint-desc {
            color: var(--text-secondary);
            font-size: 0.9rem;
            margin-top: var(--space-sm);
            line-height: 1.5;
        }

        /* ==================== FEATURES ==================== */
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: var(--space-lg);
            margin-top: var(--space-xl);
        }

        .feature-item {
            display: flex;
            align-items: flex-start;
            gap: var(--space-md);
            padding: var(--space-lg);
            background: rgba(102, 126, 234, 0.05);
            border-radius: var(--radius-md);
            transition: all var(--transition-base);
        }

        .feature-item:hover {
            background: rgba(102, 126, 234, 0.1);
            transform: translateX(8px);
        }

        .feature-icon {
            width: 48px;
            height: 48px;
            background: var(--primary-gradient);
            border-radius: var(--radius-md);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            flex-shrink: 0;
            box-shadow: var(--shadow-md);
        }

        .feature-content h4 {
            font-weight: 700;
            margin-bottom: var(--space-xs);
            color: var(--text-primary);
        }

        .feature-content p {
            color: var(--text-secondary);
            font-size: 0.9rem;
            line-height: 1.6;
        }

        /* ==================== FOOTER ==================== */
        .footer {
            background: var(--bg-card);
            border-radius: var(--radius-xl);
            padding: var(--space-2xl) var(--space-xl);
            box-shadow: var(--shadow-2xl);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            text-align: center;
        }

        .footer h3 {
            font-size: 1.75rem;
            font-weight: 800;
            margin-bottom: var(--space-xl);
            background: var(--primary-gradient);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .tech-grid {
            display: flex;
            justify-content: center;
            gap: var(--space-md);
            flex-wrap: wrap;
            margin-bottom: var(--space-2xl);
        }

        .tech-badge {
            display: inline-flex;
            align-items: center;
            gap: var(--space-xs);
            padding: var(--space-sm) var(--space-lg);
            background: var(--primary-gradient);
            color: white;
            border-radius: var(--radius-full);
            font-weight: 700;
            font-size: 0.85rem;
            transition: all var(--transition-base);
            box-shadow: var(--shadow-md);
        }

        .tech-badge:hover {
            transform: translateY(-4px) scale(1.05);
            box-shadow: var(--shadow-xl);
        }

        .github-cta {
            display: inline-flex;
            align-items: center;
            gap: var(--space-md);
            padding: var(--space-lg) var(--space-2xl);
            background: var(--primary-gradient);
            color: white;
            text-decoration: none;
            border-radius: var(--radius-full);
            font-weight: 700;
            font-size: 1.1rem;
            transition: all var(--transition-base);
            box-shadow: var(--shadow-xl);
            margin: var(--space-xl) 0;
        }

        .github-cta:hover {
            transform: translateY(-4px) scale(1.05);
            box-shadow: var(--shadow-2xl), var(--shadow-glow);
        }

        .footer-info {
            margin-top: var(--space-2xl);
            padding-top: var(--space-xl);
            border-top: 1px solid rgba(102, 126, 234, 0.2);
        }

        .footer-info p {
            color: var(--text-secondary);
            margin-bottom: var(--space-sm);
            font-size: 0.9rem;
        }

        .footer-info strong {
            color: var(--text-primary);
        }

        .footer-info a {
            color: var(--primary);
            text-decoration: none;
            font-weight: 600;
            transition: all var(--transition-fast);
        }

        .footer-info a:hover {
            text-decoration: underline;
        }

        /* ==================== RESPONSIVE DESIGN ==================== */
        @media (max-width: 1024px) {
            .cards-grid {
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            }
        }

        @media (max-width: 768px) {
            .container {
                padding: var(--space-md);
            }

            .header {
                padding: var(--space-xl) var(--space-lg);
            }

            .quick-stats,
            .cards-grid {
                grid-template-columns: 1fr;
                gap: var(--space-lg);
            }

            .nav-grid {
                grid-template-columns: 1fr;
            }

            .api-card {
                padding: var(--space-lg);
            }
        }

        @media (max-width: 480px) {
            .header h1 {
                font-size: 1.75rem;
            }

            .stat-number {
                font-size: 2rem;
            }

            .tech-grid {
                gap: var(--space-sm);
            }

            .tech-badge {
                padding: var(--space-xs) var(--space-md);
                font-size: 0.75rem;
            }
        }

        /* ==================== ACCESSIBILITY ==================== */
        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
        }

        /* ==================== UTILITIES ==================== */
        .text-gradient {
            background: var(--primary-gradient);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .scroll-smooth {
            scroll-behavior: smooth;
        }
    </style>
</head>
<body class="scroll-smooth">
    <!-- Animated Background -->
    <div class="animated-bg">
        <div class="particles" id="particles"></div>
    </div>

    <!-- Main Container -->
    <div class="container">
        <!-- Header -->
        <header class="header">
            <div class="header-badge">
                <span>⚡</span>
                <span>Next-Gen API</span>
            </div>
            
            <h1>🎯 Face Recognition Attendance System</h1>
            
            <p class="subtitle">
                Revolutionary attendance management powered by cutting-edge AI facial recognition. 
                Secure, scalable, and lightning-fast API built with modern technologies.
            </p>
            
            <div class="status-indicator">
                <div class="pulse-dot"></div>
                <span class="status-text">Server Operational</span>
            </div>

            <div class="nav-grid">
                <a href="/api" class="nav-btn">
                    <span>📊</span>
                    <span>API Info</span>
                </a>
                <a href="/health" class="nav-btn">
                    <span>🔍</span>
                    <span>Health Check</span>
                </a>
                <a href="https://github.com/AAYUSH412/Face-Recognition-Attendance-System" class="nav-btn" target="_blank">
                    <span>📖</span>
                    <span>Documentation</span>
                </a>
            </div>
        </header>

        <!-- Quick Stats -->
        <div class="quick-stats">
            <div class="stat-card">
                <span class="stat-icon">🚀</span>
                <span class="stat-number">40+</span>
                <span class="stat-label">API Endpoints</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">🔐</span>
                <span class="stat-number">JWT</span>
                <span class="stat-label">Auth Security</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">🤖</span>
                <span class="stat-number">AI</span>
                <span class="stat-label">Face Recognition</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">⚡</span>
                <span class="stat-number">99.9%</span>
                <span class="stat-label">Uptime</span>
            </div>
        </div>

        <!-- API Endpoints Cards -->
        <div class="cards-grid">
            <!-- Authentication -->
            <div class="api-card">
                <div class="card-header">
                    <div class="card-icon">🔐</div>
                    <h2 class="card-title">Authentication</h2>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-post">POST</span>
                        <span class="endpoint-path">/api/auth/register</span>
                    </div>
                    <p class="endpoint-desc">Register new user with email & face data</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-post">POST</span>
                        <span class="endpoint-path">/api/auth/login</span>
                    </div>
                    <p class="endpoint-desc">Authenticate & receive JWT token</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/auth/me</span>
                    </div>
                    <p class="endpoint-desc">Get current user profile</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-post">POST</span>
                        <span class="endpoint-path">/api/auth/refresh</span>
                    </div>
                    <p class="endpoint-desc">Refresh authentication token</p>
                </div>
            </div>

            <!-- User Management -->
            <div class="api-card">
                <div class="card-header">
                    <div class="card-icon">👥</div>
                    <h2 class="card-title">User Management</h2>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/users</span>
                    </div>
                    <p class="endpoint-desc">List all users with filters & pagination</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/users/:id</span>
                    </div>
                    <p class="endpoint-desc">Get specific user details</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-put">PUT</span>
                        <span class="endpoint-path">/api/users/:id</span>
                    </div>
                    <p class="endpoint-desc">Update user information</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-post">POST</span>
                        <span class="endpoint-path">/api/users/:id/face</span>
                    </div>
                    <p class="endpoint-desc">Upload face recognition data</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/users/export</span>
                    </div>
                    <p class="endpoint-desc">Export users data (CSV/Excel)</p>
                </div>
            </div>

            <!-- Attendance -->
            <div class="api-card">
                <div class="card-header">
                    <div class="card-icon">📊</div>
                    <h2 class="card-title">Attendance</h2>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/attendance</span>
                    </div>
                    <p class="endpoint-desc">Get attendance records with filters</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-post">POST</span>
                        <span class="endpoint-path">/api/attendance/mark</span>
                    </div>
                    <p class="endpoint-desc">Mark attendance via face/QR</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/attendance/stats</span>
                    </div>
                    <p class="endpoint-desc">Get analytics & statistics</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/attendance/export</span>
                    </div>
                    <p class="endpoint-desc">Export attendance reports</p>
                </div>
            </div>

            <!-- Events -->
            <div class="api-card">
                <div class="card-header">
                    <div class="card-icon">📅</div>
                    <h2 class="card-title">Events</h2>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/events</span>
                    </div>
                    <p class="endpoint-desc">List all events with filters</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-post">POST</span>
                        <span class="endpoint-path">/api/events</span>
                    </div>
                    <p class="endpoint-desc">Create new event with QR code</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/events/:id</span>
                    </div>
                    <p class="endpoint-desc">Get event details</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/events/:id/attendees</span>
                    </div>
                    <p class="endpoint-desc">View event attendees list</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-post">POST</span>
                        <span class="endpoint-path">/api/events/:id/regenerate-qr</span>
                    </div>
                    <p class="endpoint-desc">Regenerate event QR code</p>
                </div>
            </div>

            <!-- Departments -->
            <div class="api-card">
                <div class="card-header">
                    <div class="card-icon">🏢</div>
                    <h2 class="card-title">Departments</h2>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/departments</span>
                    </div>
                    <p class="endpoint-desc">List all departments</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-post">POST</span>
                        <span class="endpoint-path">/api/departments</span>
                    </div>
                    <p class="endpoint-desc">Create new department</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/departments/:id/users</span>
                    </div>
                    <p class="endpoint-desc">Get department members</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/departments/:id/stats</span>
                    </div>
                    <p class="endpoint-desc">Department statistics</p>
                </div>
            </div>

            <!-- Settings -->
            <div class="api-card">
                <div class="card-header">
                    <div class="card-icon">⚙️</div>
                    <h2 class="card-title">Settings</h2>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/api/settings/attendance</span>
                    </div>
                    <p class="endpoint-desc">Get attendance settings</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-put">PUT</span>
                        <span class="endpoint-path">/api/settings/attendance</span>
                    </div>
                    <p class="endpoint-desc">Update attendance configuration</p>
                </div>
                
                <div class="endpoint">
                    <div class="endpoint-header">
                        <span class="method-badge method-get">GET</span>
                        <span class="endpoint-path">/health</span>
                    </div>
                    <p class="endpoint-desc">System health check</p>
                </div>
            </div>
        </div>

        <!-- Features Section -->
        <div class="api-card">
            <div class="card-header">
                <div class="card-icon">✨</div>
                <h2 class="card-title">Key Features</h2>
            </div>
            
            <div class="features-grid">
                <div class="feature-item">
                    <div class="feature-icon">🤖</div>
                    <div class="feature-content">
                        <h4>AI Face Recognition</h4>
                        <p>Advanced facial recognition powered by TensorFlow.js with 99%+ accuracy</p>
                    </div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-icon">📱</div>
                    <div class="feature-content">
                        <h4>QR Code System</h4>
                        <p>Secure QR-based attendance with JWT encryption & time-limited codes</p>
                    </div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-icon">🔐</div>
                    <div class="feature-content">
                        <h4>JWT Security</h4>
                        <p>Enterprise-grade authentication with refresh tokens & role-based access</p>
                    </div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-icon">📊</div>
                    <div class="feature-content">
                        <h4>Real-time Analytics</h4>
                        <p>Comprehensive dashboards with attendance trends & insights</p>
                    </div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-icon">☁️</div>
                    <div class="feature-content">
                        <h4>Cloud Storage</h4>
                        <p>ImageKit integration for secure face data storage & fast delivery</p>
                    </div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-icon">⚡</div>
                    <div class="feature-content">
                        <h4>Bulk Operations</h4>
                        <p>High-performance batch processing for large-scale operations</p>
                    </div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-icon">📄</div>
                    <div class="feature-content">
                        <h4>Multi-format Export</h4>
                        <p>Export data in CSV, Excel, PDF with customizable templates</p>
                    </div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-icon">🎯</div>
                    <div class="feature-content">
                        <h4>Smart Configuration</h4>
                        <p>Flexible attendance time settings with grace periods & auto-tracking</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Footer -->
        <footer class="footer">
            <h3>🛠️ Built with Modern Technologies</h3>
            
            <div class="tech-grid">
                <span class="tech-badge">⚡ Node.js 18+</span>
                <span class="tech-badge">🚂 Express.js</span>
                <span class="tech-badge">🍃 MongoDB 7</span>
                <span class="tech-badge">🔐 JWT Auth</span>
                <span class="tech-badge">🤖 TensorFlow.js</span>
                <span class="tech-badge">☁️ ImageKit</span>
                <span class="tech-badge">⚛️ React 19</span>
                <span class="tech-badge">⚡ Vite</span>
                <span class="tech-badge">🎨 TailwindCSS</span>
                <span class="tech-badge">🐳 Docker</span>
            </div>
            
            <a href="https://github.com/AAYUSH412/Face-Recognition-Attendance-System" class="github-cta" target="_blank">
                <span>🐙</span>
                <span>View on GitHub</span>
                <span>→</span>
            </a>
            
            <div class="footer-info">
                <p><strong>Face Recognition Attendance System API</strong> v2.0.0</p>
                <p>
                    Created with ❤️ by <strong>Aayush Vaghela</strong> • 
                    <a href="https://github.com/AAYUSH412" target="_blank">@AAYUSH412</a>
                </p>
                <p style="margin-top: 16px;">
                    🌐 Server Time: ${serverTime} • 
                    <span class="text-gradient">Status: Operational ✅</span>
                </p>
                <p style="margin-top: 12px; font-size: 0.85rem; color: var(--text-light);">
                    © ${currentYear} Face Recognition Attendance System. Licensed under MIT.
                </p>
            </div>
        </footer>
    </div>

    <script>
        // Create floating particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 20;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.width = Math.random() * 4 + 2 + 'px';
                particle.style.height = particle.style.width;
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDuration = Math.random() * 10 + 10 + 's';
                particle.style.animationDelay = Math.random() * 5 + 's';
                particlesContainer.appendChild(particle);
            }
        }
        
        // Initialize on page load
        document.addEventListener('DOMContentLoaded', function() {
            createParticles();
            
            // Add click tracking
            document.querySelectorAll('.endpoint').forEach(endpoint => {
                endpoint.addEventListener('click', function() {
                    const method = this.querySelector('.method-badge').textContent;
                    const path = this.querySelector('.endpoint-path').textContent;
                    console.log('📊 Endpoint:', method, path);
                });
            });
            
            // Smooth scroll for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });
            
            // Log page load performance
            const loadTime = performance.now();
            console.log('🚀 Page loaded in', Math.round(loadTime), 'ms');
            console.log('✨ Face Recognition Attendance System API v2.0.0');
            console.log('👨‍💻 Created by Aayush Vaghela (@AAYUSH412)');
        });
        
        // Service Worker registration
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').then(() => {
                console.log('✅ Service Worker registered');
            }).catch(() => {
                // Silently fail
            });
        }
    </script>
</body>
</html>`;
};

export default hometemplate;
