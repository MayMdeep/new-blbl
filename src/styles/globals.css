@custom-variant dark (&:is(.dark *));

:root {
  --font-size: 14px;
  
  /* Syrian Heritage Color Palette */
  --damascus-gold: #D4A574;
  --aleppo-orange: #D2691E;
  --olive-green: #6B8E23;
  --stone-beige: #F5F5DC;
  --terracotta: #CD853F;
  --deep-blue: #1E3A8A;
  --warm-white: #FEFCF9;
  --charcoal: #2D2D2D;
  
  --background: var(--warm-white);
  --foreground: var(--charcoal);
  --card: #ffffff;
  --card-foreground: var(--charcoal);
  --popover: #ffffff;
  --popover-foreground: var(--charcoal);
  --primary: var(--deep-blue);
  --primary-foreground: #ffffff;
  --secondary: var(--stone-beige);
  --secondary-foreground: var(--charcoal);
  --muted: #f8f6f3;
  --muted-foreground: #6b7280;
  --accent: var(--damascus-gold);
  --accent-foreground: #ffffff;
  --destructive: #dc2626;
  --destructive-foreground: #ffffff;
  --border: rgba(0, 0, 0, 0.08);
  --input: transparent;
  --input-background: #ffffff;
  --switch-background: #e5e7eb;
  --font-weight-medium: 500;
  --font-weight-normal: 400;
  --ring: var(--damascus-gold);
  
  --chart-1: var(--damascus-gold);
  --chart-2: var(--deep-blue);
  --chart-3: var(--aleppo-orange);
  --chart-4: var(--olive-green);
  --chart-5: var(--terracotta);
  --radius: 1rem;
  --sidebar: var(--background);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--deep-blue);
  --sidebar-primary-foreground: #ffffff;
  --sidebar-accent: var(--stone-beige);
  --sidebar-accent-foreground: var(--charcoal);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--damascus-gold);
}

.dark {
  --background: #0f0f0f;
  --foreground: #f8f6f3;
  --card: #1a1a1a;
  --card-foreground: #f8f6f3;
  --popover: #1a1a1a;
  --popover-foreground: #f8f6f3;
  --primary: #3b82f6;
  --primary-foreground: #0f0f0f;
  --secondary: #262626;
  --secondary-foreground: #f8f6f3;
  --muted: #262626;
  --muted-foreground: #a3a3a3;
  --accent: #D4A574;
  --accent-foreground: #0f0f0f;
  --destructive: #ef4444;
  --destructive-foreground: #f8f6f3;
  --border: #262626;
  --input: #262626;
  --ring: #D4A574;
  --sidebar: #0f0f0f;
  --sidebar-foreground: #f8f6f3;
  --sidebar-primary: #3b82f6;
  --sidebar-primary-foreground: #0f0f0f;
  --sidebar-accent: #262626;
  --sidebar-accent-foreground: #f8f6f3;
  --sidebar-border: #262626;
  --sidebar-ring: #D4A574;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-input-background: var(--input-background);
  --color-switch-background: var(--switch-background);
  --color-ring: var(--ring);
  
  /* Custom Syrian Colors */
  --color-damascus-gold: var(--damascus-gold);
  --color-aleppo-orange: var(--aleppo-orange);
  --color-olive-green: var(--olive-green);
  --color-stone-beige: var(--stone-beige);
  --color-terracotta: var(--terracotta);
  --color-deep-blue: var(--deep-blue);
  --color-warm-white: var(--warm-white);
  --color-charcoal: var(--charcoal);
  
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  body {
    @apply bg-background text-foreground;
  }
}

/**
 * Base typography. This is not applied to elements which have an ancestor with a Tailwind text class.
 */
@layer base {
  :where(:not(:has([class*=" text-"]), :not(:has([class^="text-"])))) {
    h1 {
      font-size: var(--text-2xl);
      font-weight: var(--font-weight-medium);
      line-height: 1.2;
    }

    h2 {
      font-size: var(--text-xl);
      font-weight: var(--font-weight-medium);
      line-height: 1.3;
    }

    h3 {
      font-size: var(--text-lg);
      font-weight: var(--font-weight-medium);
      line-height: 1.4;
    }

    h4 {
      font-size: var(--text-base);
      font-weight: var(--font-weight-medium);
      line-height: 1.4;
    }

    p {
      font-size: var(--text-base);
      font-weight: var(--font-weight-normal);
      line-height: 1.6;
    }

    label {
      font-size: var(--text-base);
      font-weight: var(--font-weight-medium);
      line-height: 1.4;
    }

    button {
      font-size: var(--text-base);
      font-weight: var(--font-weight-medium);
      line-height: 1.4;
    }

    input {
      font-size: var(--text-base);
      font-weight: var(--font-weight-normal);
      line-height: 1.4;
    }
  }
}

html {
  font-size: var(--font-size);
}

/* Custom utility classes for Syrian colors */
@layer utilities {
  .bg-damascus-gold { background-color: var(--color-damascus-gold); }
  .bg-aleppo-orange { background-color: var(--color-aleppo-orange); }
  .bg-olive-green { background-color: var(--color-olive-green); }
  .bg-stone-beige { background-color: var(--color-stone-beige); }
  .bg-terracotta { background-color: var(--color-terracotta); }
  .bg-deep-blue { background-color: var(--color-deep-blue); }
  .bg-warm-white { background-color: var(--color-warm-white); }
  
  .text-damascus-gold { color: var(--color-damascus-gold); }
  .text-aleppo-orange { color: var(--color-aleppo-orange); }
  .text-olive-green { color: var(--color-olive-green); }
  .text-stone-beige { color: var(--color-stone-beige); }
  .text-terracotta { color: var(--color-terracotta); }
  .text-deep-blue { color: var(--color-deep-blue); }
  .text-charcoal { color: var(--color-charcoal); }
  
  .border-damascus-gold { border-color: var(--color-damascus-gold); }
  .border-aleppo-orange { border-color: var(--color-aleppo-orange); }
  .border-olive-green { border-color: var(--color-olive-green); }
  .border-terracotta { border-color: var(--color-terracotta); }
  .border-deep-blue { border-color: var(--color-deep-blue); }
}

/* Custom animations */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse-slow {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-shimmer {
  background: linear-gradient(90deg, transparent, rgba(212, 165, 116, 0.2), transparent);
  background-size: 200% 100%;
  animation: shimmer 2s infinite;
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

.animate-pulse-slow {
  animation: pulse-slow 3s ease-in-out infinite;
}