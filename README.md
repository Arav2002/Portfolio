# Aravinthan Aravazhi — Portfolio

Single-page portfolio built with **React 19 + Vite + Tailwind CSS 4**, framer-motion and Lenis smooth scrolling. Lavender light theme (with dark mode), Plus Jakarta Sans + Roboto, Font Awesome icons.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
firebase deploy  # hosting serves dist/
```

## Structure

```
src/
  data/portfolio.js        all content (profile, experience, projects, skills…)
  hooks/                   useTheme, useSmoothScroll, useMediaQuery
  components/
    layout/                Navbar, Footer
    effects/               ScrollProgress
    ui/                    GlareHover, SpecularButton, TiltedCard, ReflectiveCard, LogoLoop,
                           OrbitImages, ScrollExpand, ScrollStack, HorizontalScroll, AccordionGallery, Img,
                           CircularCarousel, CircularGallery, Lanyard, WaveDivider,
                           Reveal, SplitText, CountUp, SectionHeading
  sections/                Hero, Marquee, About, Metrics, Services, Skills, NewChapter,
                           Experience, Projects, Journey, Certifications, Education, Contact
```

Edit `src/data/portfolio.js` to change any text. Resume PDF lives in `public/resume/`.
