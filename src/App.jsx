import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  GlobalStyles,
  IconButton,
  Stack,
  Typography,
  Collapse,
} from "@mui/material";
import {
  ArrowForwardRounded,
  ArrowOutwardRounded,
  CloseRounded,
  DownloadRounded,
  MailOutlineRounded,
  MenuRounded,
  NorthEastRounded,
  LocationOnOutlined,
} from "@mui/icons-material";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaReact, FaNodeJs } from "react-icons/fa";

// Keep this PDF in the existing assets folder, or update the import to your CV path.
import Resume from "./assets/FullStack Web Developer.pdf";

const P = {
  bg: "#090D17",
  elevated: "#111827",
  surface: "#131B2B",
  surface2: "#192233",
  ink: "#F5F7FC",
  muted: "#A2ACBE",
  soft: "#75819B",
  line: "rgba(212,226,255,.12)",
  mint: "#82E7D1",
  violet: "#B6A8FF",
  blue: "#83B9FF",
};

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/AltafShahna", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/altaf-ahmed-shahna",
    icon: FaLinkedinIn,
  },
];

const NAV = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Websites", href: "#links" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
];

// Wording deliberately describes the practical work - not invented results or metrics.
const PROJECTS = [

  {
    title: "Operations Portal",
    category: "Enterprise apps",
    tag: "INTERNAL SYSTEMS",
    description:
      "Developed and maintained operational tools for equipment maintenance, journey management, HSE reporting, diesel tracking and daily activity logs. Worked on forms, REST APIs, approval workflows, PDF and Excel exports, automated email notifications, scheduled daily reports and reminders.",
    tech: [
      "React",
      "MUI",
      "Node.js",
      "Express",
      "MySQL",
      "RBAC",
      "Nodemailer",
      "Cron Jobs",
    ],
    href: "https://iws-portal.com",
    linkText: "Open portal",
    links: [
      { label: "IWS Website", href: "https://iws.com.sa" },
      { label: "Operations Portal", href: "https://iws-portal.com" },
    ],
    visual: "operations",
    accent: P.mint,
  },
  {
    title: "ABAAD Portal & Performance",
    category: "Enterprise apps",
    tag: "ACCESS & TEAM WORKFLOWS",
    description:
      "Developed a centralized application portal with role-based access, employee task management, performance ratings and an internal chat system supporting direct and group messaging. Added task reminders, deadline alerts, email notifications and PWA notifications to help employees and supervisors stay updated.",
    tech: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MySQL",
      "RBAC",
      "PWA",
      "Nodemailer", "Cron Jobs"
    ],
    href: "https://abaadportal.com",
    linkText: "View portal",
    links: [
      { label: "ABAAD Portal", href: "https://abaadportal.com" },
      {
        label: "Performance App",
        href: "https://performance.abaadportal.com",
      },
    ],
    visual: "abaad",
    accent: P.violet,
  },

  {
    title: "KM AlSharq ERP",
    category: "Enterprise apps",
    tag: "SALES & BUSINESS OPERATIONS",
    description:
      "ERP screens and workflows for quotations, pro forma invoices, sales orders, delivery notes, invoicing, purchasing, customers and products.",
    tech: ["React", "MUI", "Express", "SQL", "RBAC"],
    href: "https://erp.km-alsharq.com",
    linkText: "View ERP",
    links: [
      { label: "Company Website", href: "https://km-alsharq.com" },
      { label: "KM ERP", href: "https://erp.km-alsharq.com" },
    ],
    visual: "erp",
    accent: P.blue,
  },
  {
    title: "Smile With Me",
    category: "Websites",
    tag: "TRAVEL & BOOKINGS",
    description:
      "Travel, event and volunteering pages, booking and consultation flows, admin interfaces and Stripe checkout integration for a service-focused website.",
    tech: ["React", "Node.js", "Stripe", "REST APIs"],
    href: "https://with-thesmile.com",
    linkText: "Visit website",
    links: [
      { label: "Travel Website", href: "https://with-thesmile.com" },
      { label: "CRM", href: "https://crm.with-thesmile.com" },
    ],
    visual: "travel",
    accent: "#F6BE94",
  },
  {
    title: "Projea Al Saudi",
    category: "Websites",
    tag: "CORPORATE WEBSITE",
    description:
      "A responsive construction-company website with reusable pages, project sections, contact forms and restrained motion effects.",
    tech: ["React", "MUI", "Framer Motion"],
    href: "https://projeasa.com",
    linkText: "Visit website",
    links: [{ label: "Company Website", href: "https://projeasa.com" }],
    visual: "construction",
    accent: "#D1C0A1",
  },
  {
    title: "PureMinds",
    category: "Websites",
    tag: "CREATIVE FRONTEND",
    description:
      "Worked on a responsive company website using TypeScript, reusable React components and interaction-focused animations.",
    tech: ["React", "TypeScript", "Framer Motion"],
    href: "https://pureminds.com.sa",
    linkText: "Visit website",
    links: [{ label: "Company Website", href: "https://pureminds.com.sa" }],
    visual: "creative",
    accent: "#F3A4D9",
  },
];

// Edit this single array when a domain or app URL changes.
// Application/demo pages may ask for a login. Halol Alabar is listed as a
// requested company website, not as a claim of authorship.
const SITE_LINKS = [
  {
    name: "Industrial Well Solutions",
    group: "Websites",
    domain: "iws.com.sa",
    href: "https://iws.com.sa",
    summary: "Oilfield services company",
    initials: "IW",
    color: P.mint,
  },
  {
    name: "Halol Alabar Company",
    group: "Websites",
    domain: "halolalabar.com.sa",
    href: "https://halolalabar.com.sa",
    summary: "Oilfield services company website",
    initials: "HA",
    color: "#ECC99D",
  },
  {
    name: "KM AlSharq Trading",
    group: "Websites",
    domain: "km-alsharq.com",
    href: "https://km-alsharq.com",
    summary: "Trading company website",
    initials: "KM",
    color: P.blue,
  },
  {
    name: "Smile With Me",
    group: "Websites",
    domain: "with-thesmile.com",
    href: "https://with-thesmile.com",
    summary: "Travel, events and volunteering website",
    initials: "SM",
    color: "#F6BE94",
  },
  {
    name: "Projea Al Saudi",
    group: "Websites",
    domain: "projeasa.com",
    href: "https://projeasa.com",
    summary: "Construction company website",
    initials: "PA",
    color: "#D1C0A1",
  },
  {
    name: "PureMinds",
    group: "Websites",
    domain: "pureminds.com.sa",
    href: "https://pureminds.com.sa",
    summary: "Company website",
    initials: "PM",
    color: "#F3A4D9",
  },
  {
    name: "iNube Software Solutions",
    group: "Websites",
    domain: "inubesolutions.com",
    href: "https://www.inubesolutions.com",
    summary: "Insurance technology company",
    initials: "IN",
    color: P.violet,
  },
  {
    name: "IWS Operations Portal",
    group: "Apps & ERP",
    domain: "iws-portal.com",
    href: "https://iws-portal.com",
    summary: "Maintenance, HSE, journeys and operations",
    initials: "OP",
    color: P.mint,
    restricted: true,
  },
  {
    name: "ABAAD Portal",
    group: "Apps & ERP",
    domain: "abaadportal.com",
    href: "https://abaadportal.com",
    summary: "Single sign-on and application access",
    initials: "AB",
    color: P.violet,
    restricted: true,
  },
  {
    name: "ABAAD Performance",
    group: "Apps & ERP",
    domain: "performance.abaadportal.com",
    href: "https://performance.abaadportal.com",
    summary: "Tasks, employee ratings and team chat",
    initials: "AP",
    color: P.violet,
    restricted: true,
  },
  {
    name: "KM AlSharq ERP",
    group: "Apps & ERP",
    domain: "erp.km-alsharq.com",
    href: "https://erp.km-alsharq.com",
    summary: "Sales, invoicing, purchasing and reporting",
    initials: "ER",
    color: P.blue,
    restricted: true,
  },
  {
    name: "Smile With Me CRM",
    group: "Apps & ERP",
    domain: "crm.with-thesmile.com",
    href: "https://crm.with-thesmile.com",
    summary: "Customer and service administration",
    initials: "CR",
    color: "#F6BE94",
    restricted: true,
  },
  {
    name: "iNube - B2B Demo",
    group: "iNube demos",
    domain: "uat.protectivemicro.com",
    href: "http://uat.protectivemicro.com/pages/login-page",
    summary: "Insurance agent/partner test login",
    initials: "B2",
    color: P.blue,
    restricted: true,
    legacy: true,
  },
  {
    name: "iNube - B2C Demo",
    group: "iNube demos",
    domain: "uat.protectivemicro.com",
    href: "http://uat.protectivemicro.com/Nepal/B2CLogin",
    summary: "Customer-facing insurance test login",
    initials: "BC",
    color: P.mint,
    restricted: true,
    legacy: true,
  },
];

const ABOUT_CARDS = [
  {
    number: "01",
    label: "WHAT I BUILD",
    title: "Applications for everyday operations",
    description:
      "Maintenance records, journey forms, fuel logs, HSE reports and documents used in daily operations.",
    color: P.mint,
  },
  {
    number: "02",
    label: "HOW I WORK",
    title: "From interface to database",
    description:
      "Adding features, fixing bugs, working with APIs and SQL, and keeping existing applications running.",
    color: P.violet,
  },
  {
    number: "03",
    label: "ABAAD SYSTEMS",
    title: "Tasks, performance and chat",
    description:
      "Task assignments, employee performance ratings, deadline reminders and direct/group messaging for ABAAD.",
    color: P.mint,
  },
  {
    number: "04",
    label: "ERP & REPORTS",
    title: "Business workflows and reports",
    description:
      "Quotations, invoices, purchasing and reports. Also basic Odoo updates to pages, fields, columns and PDF layouts.",
    color: P.violet,
  },
];

const SKILLS = [
  {
    title: "Frontend",
    items: [
      "React",
      "JavaScript",
      "TypeScript",
      "Material UI",
      "HTML & CSS",
      "Vite",
      "Responsive UI",
    ],
  },
  {
    title: "Backend & data",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MySQL",
      "SQL",
      "JWT",
      "Role-based access",
    ],
  },
  {
    title: "Features & integrations",
    items: [
      "PDF reports",
      "Excel exports",
      "Email notifications",
      "Stripe",
      "File uploads",
      "Offline forms",
    ],
  },
  {
    title: "Tools & workflow",
    items: [
      "Git / GitHub",
      "Docker",
      "Azure Boards",
      "Deployment support",
      "Bug fixing",
      "API testing",
    ],
  },
];

const pill = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  border: `1px solid ${P.line}`,
  borderRadius: "100px",
  py: 0.9,
  px: 1.7,
  color: P.muted,
  fontSize: "0.78rem",
  fontWeight: 600,
  letterSpacing: ".02em",
};

const primaryBtn = {
  bgcolor: P.mint,
  color: "#0C2020",
  textTransform: "none",
  borderRadius: "12px",
  px: 2.6,
  py: 1.35,
  fontWeight: 800,
  fontSize: ".91rem",
  boxShadow: "0 10px 30px rgba(130,231,209,.16)",
  "&:hover": {
    bgcolor: "#B3F8E7",
    boxShadow: "0 14px 36px rgba(130,231,209,.26)",
  },
};

const secondaryBtn = {
  color: P.ink,
  border: `1px solid ${P.line}`,
  bgcolor: "rgba(255,255,255,.035)",
  textTransform: "none",
  borderRadius: "12px",
  px: 2.4,
  py: 1.3,
  fontWeight: 650,
  fontSize: ".91rem",
  "&:hover": {
    bgcolor: "rgba(255,255,255,.08)",
    borderColor: "rgba(255,255,255,.25)",
  },
};

function FadeIn({ children, delay = 0, sx = {} }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay, ease: "easeOut" }}
      style={sx}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }) {
  return (
    <Typography
      sx={{
        color: P.mint,
        fontWeight: 850,
        fontSize: ".73rem",
        letterSpacing: ".19em",
        textTransform: "uppercase",
        mb: 1.7,
      }}
    >
      {children}
    </Typography>
  );
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <Box sx={{ mb: { xs: 3.5, md: 5 } }}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Typography
        component="h2"
        sx={{
          color: P.ink,
          fontWeight: 850,
          fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
          lineHeight: 1.1,
          letterSpacing: "-.045em",
          maxWidth: 760,
        }}
      >
        {title}
      </Typography>
      {description && (
        <Typography
          sx={{
            color: P.muted,
            mt: 2,
            maxWidth: 660,
            fontSize: "1rem",
            lineHeight: 1.8,
          }}
        >
          {description}
        </Typography>
      )}
    </Box>
  );
}

function MockRow({ title, color, line = "58%" }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.2,
        p: 1.25,
        borderRadius: "11px",
        border: "1px solid rgba(255,255,255,.09)",
        bgcolor: "rgba(255,255,255,.035)",
      }}
    >
      <Box
        sx={{
          width: 7,
          height: 28,
          borderRadius: 5,
          bgcolor: color,
          flexShrink: 0,
        }}
      />
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          sx={{
            color: "#E9EEFF",
            fontWeight: 700,
            fontSize: ".71rem",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </Typography>
        <Box
          sx={{
            height: 3,
            width: line,
            bgcolor: "rgba(224,233,255,.22)",
            borderRadius: 10,
            mt: 0.9,
          }}
        />
      </Box>
      <ArrowOutwardRounded
        sx={{ fontSize: 15, color: "rgba(225,235,255,.5)" }}
      />
    </Box>
  );
}

function HeroVisual() {
  const reduceMotion = useReducedMotion();
  return (
    <Box
      sx={{
        position: "relative",
        isolation: "isolate",
        mx: "auto",
        width: "100%",
        maxWidth: 530,
        py: { xs: 3, md: 6 },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: "7% 0% 0% 0%",
          background:
            "radial-gradient(ellipse at center, rgba(109,111,227,.26) 0%, rgba(47,132,125,.15) 36%, transparent 70%)",
          filter: "blur(28px)",
          zIndex: -1,
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          width: 440,
          height: 440,
          maxWidth: "100%",
          border: "1px solid rgba(150,169,232,.15)",
          borderRadius: "50%",
          top: "5%",
          right: "-6%",
          zIndex: -1,
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          width: 330,
          height: 330,
          maxWidth: "80%",
          border: "1px dashed rgba(150,169,232,.12)",
          borderRadius: "50%",
          top: "16%",
          right: "5%",
          zIndex: -1,
        }}
      />
      <motion.div
        animate={reduceMotion ? {} : { y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Box
          sx={{
            position: "relative",
            mx: { xs: 0, sm: 2 },
            border: "1px solid rgba(216,229,255,.23)",
            bgcolor: "#131B2C",
            borderRadius: "22px",
            boxShadow: "0 35px 80px rgba(0,0,0,.46)",
            overflow: "hidden",
            transform: { md: "rotate(-2deg)" },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${P.line}`,
              px: 2.2,
              py: 1.65,
              bgcolor: "rgba(255,255,255,.025)",
            }}
          >
            <Stack direction="row" spacing={0.6} aria-hidden="true">
              {["#FF8288", "#F5C669", "#79DCA9"].map((c) => (
                <Box
                  key={c}
                  sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: c }}
                />
              ))}
            </Stack>
            <Typography
              sx={{ color: P.soft, fontSize: ".68rem", letterSpacing: ".04em" }}
            >
              portfolio / what I build
            </Typography>
            <Box sx={{ width: 39 }} />
          </Box>
          <Box sx={{ p: { xs: 2, md: 2.7 } }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2.1,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    color: P.mint,
                    fontSize: ".62rem",
                    fontWeight: 800,
                    letterSpacing: ".14em",
                    mb: 0.65,
                  }}
                >
                  FULL-STACK WORK
                </Typography>
                <Typography
                  sx={{
                    color: "#F2F6FF",
                    fontSize: "1.15rem",
                    fontWeight: 800,
                    letterSpacing: "-.03em",
                  }}
                >
                  From forms to finished workflows
                </Typography>
              </Box>
              <Box
                sx={{
                  width: 35,
                  height: 35,
                  borderRadius: "11px",
                  border: "1px solid rgba(130,231,209,.28)",
                  display: "grid",
                  placeItems: "center",
                  bgcolor: "rgba(130,231,209,.08)",
                  color: P.mint,
                  flexShrink: 0,
                  ml: 1,
                }}
              >
                <FaReact size={19} />
              </Box>
            </Box>
            <Box
              sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.2 }}
            >
              <MockRow title="Maintenance" color={P.mint} line="55%" />
              <MockRow title="Journey management" color={P.blue} line="65%" />
              <MockRow title="Fuel tracking" color="#EDB889" line="43%" />
              <MockRow title="HSE reporting" color={P.violet} line="61%" />
            </Box>
            <Box
              sx={{
                border: `1px solid ${P.line}`,
                borderRadius: "13px",
                px: 1.5,
                py: 1.8,
                mt: 1.4,
                background:
                  "linear-gradient(125deg,rgba(92,115,167,.10),rgba(72,117,109,.07))",
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 1.6 }}
              >
                <Typography
                  sx={{ color: "#D1DBEF", fontSize: ".69rem", fontWeight: 750 }}
                >
                  The everyday workflow
                </Typography>
                <Typography sx={{ color: P.soft, fontSize: ".64rem" }}>
                  UI + API + DATA
                </Typography>
              </Stack>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 16px 1fr 16px 1fr",
                  gap: 0.65,
                  alignItems: "center",
                }}
              >
                {["Capture", "Review", "Report"].map((step, i) => (
                  <React.Fragment key={step}>
                    <Box
                      sx={{
                        py: 1.1,
                        textAlign: "center",
                        bgcolor:
                          i === 2
                            ? "rgba(130,231,209,.15)"
                            : "rgba(255,255,255,.07)",
                        border:
                          i === 2
                            ? "1px solid rgba(130,231,209,.27)"
                            : "1px solid rgba(255,255,255,.04)",
                        borderRadius: "9px",
                      }}
                    >
                      <Typography
                        sx={{
                          color: i === 2 ? P.mint : "#D8E2F5",
                          fontSize: ".66rem",
                          fontWeight: 750,
                        }}
                      >
                        {step}
                      </Typography>
                    </Box>
                    {i < 2 && (
                      <ArrowForwardRounded
                        sx={{ fontSize: 15, color: P.soft }}
                      />
                    )}
                  </React.Fragment>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </motion.div>
      <Box
        sx={{
          position: "absolute",
          top: { xs: "4%", sm: "6%" },
          right: { xs: "-1%", sm: "-5%" },
          bgcolor: "#26334C",
          color: P.ink,
          border: "1px solid rgba(208,221,255,.2)",
          borderRadius: "11px",
          py: 1.1,
          px: 1.4,
          boxShadow: "0 18px 40px rgba(0,0,0,.3)",
          transform: "rotate(6deg)",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <FaNodeJs color={P.mint} size={17} />
          <Typography sx={{ fontSize: ".73rem", fontWeight: 800 }}>
            React + Node.js
          </Typography>
        </Stack>
      </Box>
      <Box
        sx={{
          position: "absolute",
          bottom: { xs: "1%", sm: "4%" },
          left: { xs: "-1%", sm: "-5%" },
          bgcolor: "#F1F5FF",
          color: "#17213A",
          borderRadius: "11px",
          py: 1.1,
          px: 1.6,
          boxShadow: "0 18px 40px rgba(0,0,0,.29)",
          transform: "rotate(-5deg)",
        }}
      >
        <Typography
          sx={{ fontSize: ".69rem", letterSpacing: ".08em", fontWeight: 900 }}
        >
          BUILD / IMPROVE / SUPPORT
        </Typography>
      </Box>
    </Box>
  );
}

// Designed, illustrative graphics - not screenshots or made-up performance figures.
function ProjectArtwork({ type, accent }) {
  const artBase = {
    height: { xs: 190, sm: 200 },
    position: "relative",
    overflow: "hidden",
    borderRadius: "17px 17px 0 0",
    borderBottom: "1px solid rgba(212,226,255,.07)",
    background: `radial-gradient(circle at 80% 20%, ${accent}28, transparent 45%), #151E31`,
  };
  const windowStyle = {
    border: "1px solid rgba(230,239,255,.18)",
    bgcolor: "rgba(12,19,34,.92)",
    borderRadius: "12px",
    boxShadow: "0 24px 36px rgba(0,0,0,.22)",
  };
  const miniHeader = (
    <Stack direction="row" spacing={0.42} sx={{ mb: 1.5 }}>
      {[1, 2, 3].map((i) => (
        <Box
          key={i}
          sx={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            bgcolor: i === 1 ? accent : "rgba(225,235,255,.25)",
          }}
        />
      ))}
    </Stack>
  );
  return (
    <Box sx={artBase} aria-hidden="true">
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.36,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
          backgroundSize: "25px 25px",
          maskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />
      {type === "operations" && (
        <Box
          sx={{
            ...windowStyle,
            position: "absolute",
            left: "12%",
            right: "10%",
            top: 20,
            p: 2,
            transform: "rotate(-3deg)",
          }}
        >
          {miniHeader}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 1.35 }}
          >
            <Typography
              sx={{ fontSize: 12, fontWeight: 800, color: "#ECF3FF" }}
            >
              Operations
            </Typography>
            <Box
              sx={{
                borderRadius: 3,
                px: 1,
                py: 0.38,
                bgcolor: `${accent}25`,
                color: accent,
                fontSize: 9,
                fontWeight: 800,
              }}
            >
              MODULES
            </Box>
          </Stack>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 1,
            }}
          >
            {["Journey", "Maintenance", "Diesel"].map((s, i) => (
              <Box
                key={s}
                sx={{
                  border: "1px solid rgba(255,255,255,.08)",
                  borderRadius: 1.5,
                  py: 1.1,
                  textAlign: "center",
                  bgcolor: "rgba(255,255,255,.035)",
                }}
              >
                <Box
                  sx={{
                    width: 13,
                    height: 13,
                    mx: "auto",
                    mb: 0.8,
                    borderRadius: 1,
                    bgcolor: [accent, P.blue, P.violet][i],
                  }}
                />
                <Typography
                  sx={{ color: P.muted, fontSize: 9, fontWeight: 700 }}
                >
                  {s}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ display: "flex", gap: 0.7, mt: 1.4 }}>
            {[30, 65, 42, 80, 55, 72, 42].map((w, i) => (
              <Box
                key={i}
                sx={{
                  height: 5,
                  borderRadius: 2,
                  flex: w,
                  bgcolor: i % 2 ? `${accent}88` : "rgba(255,255,255,.14)",
                }}
              />
            ))}
          </Box>
        </Box>
      )}
      {type === "abaad" && (
        <>
          <Box
            sx={{
              position: "absolute",
              left: "17%",
              top: 21,
              right: "17%",
              bottom: 20,
              border: "1px solid rgba(182,168,255,.2)",
              borderRadius: "50%",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              left: "33%",
              top: 44,
              width: "34%",
              py: 1.8,
              borderRadius: "18px",
              display: "grid",
              placeItems: "center",
              bgcolor: "#28243E",
              border: `1px solid ${accent}88`,
              boxShadow: `0 0 45px ${accent}2A`,
            }}
          >
            <Typography
              sx={{
                color: accent,
                fontWeight: 900,
                fontSize: "1.55rem",
                letterSpacing: "-.08em",
              }}
            >
              AA
            </Typography>
            <Typography sx={{ fontSize: 9, color: "#C9C4DE", mt: -0.5 }}>
              PORTAL
            </Typography>
          </Box>
          {[
            { text: "Admin", left: "8%", bottom: 30 },
            { text: "Supervisor", left: "61%", bottom: 28 },
            { text: "Employee", left: "66%", top: 24 },
          ].map((p) => (
            <Box
              key={p.text}
              sx={{
                position: "absolute",
                left: p.left,
                bottom: p.bottom,
                top: p.top,
                bgcolor: "#222A42",
                border: "1px solid rgba(211,220,255,.18)",
                px: 1.5,
                py: 1,
                borderRadius: "9px",
                color: "#E9E9FF",
                fontSize: 10,
                fontWeight: 750,
                boxShadow: "0 10px 25px rgba(0,0,0,.2)",
              }}
            >
              {p.text}
            </Box>
          ))}
        </>
      )}
      {type === "erp" && (
        <Box
          sx={{
            ...windowStyle,
            position: "absolute",
            left: "11%",
            right: "11%",
            top: 18,
            p: 1.75,
            transform: "rotate(2deg)",
          }}
        >
          {miniHeader}
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
            <Typography sx={{ color: P.ink, fontSize: 12, fontWeight: 850 }}>
              Documents
            </Typography>
            <Box
              sx={{
                width: 44,
                height: 8,
                bgcolor: `${accent}66`,
                borderRadius: 4,
              }}
            />
          </Stack>
          {["Quotation", "Sales order", "Purchase order"].map((name, i) => (
            <Box
              key={name}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                py: 0.75,
                borderTop: "1px solid rgba(255,255,255,.09)",
              }}
            >
              <Box
                sx={{
                  width: 20,
                  height: 23,
                  borderRadius: 1,
                  bgcolor: `${accent}2A`,
                  border: `1px solid ${accent}55`,
                }}
              />
              <Typography
                sx={{
                  color: "#DDE5F7",
                  fontSize: 10,
                  flex: 1,
                  fontWeight: 650,
                }}
              >
                {name}
              </Typography>
              <Box
                sx={{
                  width: 48 - i * 5,
                  height: 5,
                  borderRadius: 4,
                  bgcolor: "rgba(222,233,255,.16)",
                }}
              />
            </Box>
          ))}
        </Box>
      )}
      {type === "travel" && (
        <>
          <Box
            sx={{
              position: "absolute",
              width: 188,
              height: 188,
              borderRadius: "50%",
              right: "7%",
              top: -26,
              background:
                "radial-gradient(circle at 32% 25%, #FFE9D2, #EFB18A 36%, #995C65 75%, #4F465D 100%)",
              boxShadow: "0 0 65px rgba(239,177,138,.24)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: "14px 10%",
              borderRadius: "50%",
              border: "1px solid rgba(255,230,212,.27)",
              transform: "rotate(-24deg)",
            }}
          />
          <Box
            sx={{
              ...windowStyle,
              position: "absolute",
              top: 38,
              left: "8%",
              width: "57%",
              p: 2,
              transform: "rotate(-5deg)",
              bgcolor: "rgba(24,29,47,.92)",
            }}
          >
            <Typography
              sx={{
                fontSize: 10,
                letterSpacing: ".2em",
                fontWeight: 900,
                color: accent,
              }}
            >
              GO SOMEWHERE
            </Typography>
            <Typography
              sx={{
                fontSize: 20,
                color: P.ink,
                fontWeight: 900,
                letterSpacing: "-.06em",
                my: 1,
              }}
            >
              Explore more.
            </Typography>
            <Typography sx={{ fontSize: 10, color: P.muted, lineHeight: 1.6 }}>
              Travel / Events / Volunteering
            </Typography>
          </Box>
          <Box
            sx={{
              position: "absolute",
              bottom: 19,
              right: "9%",
              borderRadius: "9px",
              bgcolor: "#FFF1DF",
              color: "#403347",
              px: 1.5,
              py: 0.9,
              fontWeight: 850,
              fontSize: 10,
              transform: "rotate(6deg)",
            }}
          >
            BOOKING FLOW
          </Box>
        </>
      )}
      {type === "construction" && (
        <>
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: "14%",
              height: 116,
              width: 76,
              bgcolor: "#3B4758",
              border: "1px solid rgba(255,255,255,.24)",
              transform: "skewY(-8deg)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: "38%",
              height: 159,
              width: 90,
              bgcolor: "#566173",
              border: "1px solid rgba(255,255,255,.29)",
              transform: "skewY(7deg)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: "64%",
              height: 95,
              width: 74,
              bgcolor: "#273448",
              border: "1px solid rgba(255,255,255,.21)",
              transform: "skewY(-7deg)",
            }}
          />
          {["22%", "43%", "64%"].map((top) => (
            <Box
              key={top}
              sx={{
                position: "absolute",
                left: "43%",
                top,
                width: 50,
                height: 2,
                bgcolor: "rgba(230,237,245,.28)",
              }}
            />
          ))}
          <Box
            sx={{
              position: "absolute",
              left: "10%",
              top: 22,
              color: "#EEE7DD",
              fontWeight: 900,
              letterSpacing: ".18em",
              fontSize: 10,
            }}
          >
            BUILDING IDEAS
          </Box>
        </>
      )}
      {type === "creative" && (
        <>
          <Box
            sx={{
              position: "absolute",
              width: 230,
              height: 230,
              top: -78,
              right: -15,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 35% 45%, #F0C0FF, #B994FF 38%, #5B74C0 68%, transparent 72%)",
              opacity: 0.92,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              width: 200,
              height: 200,
              top: 33,
              right: "18%",
              borderRadius: "50%",
              border: "2px solid rgba(255,255,255,.65)",
              transform: "rotateX(64deg) rotate(-25deg)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: 24,
              left: "9%",
              bgcolor: "rgba(14,20,38,.85)",
              border: "1px solid rgba(255,255,255,.23)",
              borderRadius: 2,
              px: 2,
              py: 1.2,
            }}
          >
            <Typography
              sx={{
                color: "#F8E1F4",
                fontSize: 16,
                letterSpacing: "-.05em",
                fontWeight: 900,
              }}
            >
              Design in motion.
            </Typography>
            <Typography sx={{ color: P.muted, fontSize: 10, mt: 0.5 }}>
              REACT / TYPESCRIPT / ANIMATION
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
}

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={reduceMotion ? {} : { y: -5 }}
      transition={{ duration: 0.42, delay: (index % 2) * 0.08 }}
      style={{ height: "100%" }}
    >
      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          borderRadius: "18px",
          border: `1px solid ${P.line}`,
          bgcolor: "#111929",
          transition: "border-color .2s, box-shadow .2s",
          "&:hover": {
            borderColor: "rgba(214,228,255,.32)",
            boxShadow: "0 25px 65px rgba(0,0,0,.19)",
          },
        }}
      >
        <ProjectArtwork type={project.visual} accent={project.accent} />
        <Box
          sx={{
            px: { xs: 2.5, md: 3 },
            pt: 2.5,
            pb: 2.7,
            display: "flex",
            flexDirection: "column",
            flex: 1,
          }}
        >
          <Typography
            sx={{
              color: project.accent,
              fontSize: ".69rem",
              fontWeight: 850,
              letterSpacing: ".13em",
            }}
          >
            {project.tag}
          </Typography>
          <Typography
            component="h3"
            sx={{
              color: P.ink,
              fontSize: "1.26rem",
              fontWeight: 850,
              letterSpacing: "-.025em",
              mt: 1.1,
              mb: 1.1,
            }}
          >
            {project.title}
          </Typography>
          <Typography
            sx={{
              color: P.muted,
              fontSize: ".91rem",
              lineHeight: 1.75,
              flex: 1,
            }}
          >
            {project.description}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 0.75,
              mt: 2.2,
              mb: 2.1,
            }}
          >
            {project.tech.map((item) => (
              <Box
                key={item}
                component="span"
                sx={{
                  color: "#B6C1D4",
                  border: `1px solid ${P.line}`,
                  bgcolor: "rgba(255,255,255,.025)",
                  borderRadius: "7px",
                  px: 1.1,
                  py: 0.5,
                  fontSize: ".72rem",
                  fontWeight: 600,
                }}
              >
                {item}
              </Box>
            ))}
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {(
              project.links || [{ label: project.linkText, href: project.href }]
            ).map((link) => (
              <Box
                key={link.href}
                component="a"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.6,
                  color: P.ink,
                  fontWeight: 750,
                  fontSize: ".78rem",
                  textDecoration: "none",
                  border: `1px solid ${P.line}`,
                  borderRadius: "9px",
                  px: 1.35,
                  py: 1,
                  bgcolor: "rgba(255,255,255,.035)",
                  transition: "all .2s",
                  "&:hover": {
                    color: project.accent,
                    borderColor: `${project.accent}66`,
                    bgcolor: `${project.accent}0F`,
                  },
                }}
              >
                {link.label} <ArrowOutwardRounded sx={{ fontSize: 16 }} />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </motion.article>
  );
}

function SiteCard({ item, index }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.04 }}
      style={{ height: "100%", minWidth: 0 }}
    >
      <Box
        component="a"
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${item.name} - ${item.domain}`}
        sx={{
          position: "relative",
          height: "100%",
          minHeight: 168,
          p: 2.35,
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: P.ink,
          border: `1px solid ${P.line}`,
          borderRadius: "16px",
          bgcolor: P.surface,
          overflow: "hidden",
          transition: "transform .2s, border-color .2s, box-shadow .2s",
          "&:hover": {
            transform: "translateY(-4px)",
            borderColor: `${item.color}77`,
            boxShadow: `0 18px 40px ${item.color}12`,
          },
          "&:focus-visible": {
            outline: `2px solid ${item.color}`,
            outlineOffset: 3,
          },
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            width: 150,
            height: 150,
            top: -95,
            right: -60,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${item.color}28, transparent 70%)`,
            pointerEvents: "none",
          }}
        />
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.35}
          sx={{ position: "relative", mb: 1.45 }}
        >
          <Box
            sx={{
              width: 39,
              height: 39,
              borderRadius: "11px",
              display: "grid",
              placeItems: "center",
              bgcolor: `${item.color}15`,
              border: `1px solid ${item.color}45`,
              color: item.color,
              flexShrink: 0,
              fontWeight: 900,
              fontSize: ".8rem",
            }}
          >
            {item.initials}
          </Box>
          <Typography
            component="h3"
            sx={{
              fontWeight: 800,
              fontSize: ".94rem",
              color: P.ink,
              lineHeight: 1.3,
              flex: 1,
            }}
          >
            {item.name}
          </Typography>
          <ArrowOutwardRounded
            sx={{ color: item.color, fontSize: 21, flexShrink: 0 }}
          />
        </Stack>
        <Typography
          sx={{
            color: P.muted,
            fontSize: ".8rem",
            lineHeight: 1.55,
            mb: 1.8,
            flex: 1,
          }}
        >
          {item.summary}
        </Typography>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={1}
        >
          <Typography
            sx={{
              color: item.color,
              fontSize: ".73rem",
              fontWeight: 700,
              overflowWrap: "anywhere",
            }}
          >
            {item.domain}
          </Typography>
          {item.restricted && (
            <Typography
              sx={{
                fontSize: ".63rem",
                fontWeight: 750,
                color: P.soft,
                whiteSpace: "nowrap",
              }}
            >
              {item.legacy ? "UAT" : "Login may apply"}
            </Typography>
          )}
        </Stack>
      </Box>
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        borderBottom: `1px solid ${P.line}`,
        bgcolor: "rgba(9,13,23,.86)",
        backdropFilter: "blur(20px)",
      }}
    >
      <Container maxWidth="lg" sx={{ maxWidth: "1190px !important" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 76,
            gap: 2,
          }}
        >
          <Box
            component="a"
            href="#top"
            aria-label="Go to top"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
              textDecoration: "none",
              color: P.ink,
            }}
          >
            <Box
              sx={{
                width: 39,
                height: 39,
                borderRadius: "11px",
                bgcolor: P.mint,
                display: "grid",
                placeItems: "center",
                fontWeight: 950,
                color: "#0A1B1E",
                letterSpacing: "-.09em",
                fontSize: "1.04rem",
              }}
            >
              AA
            </Box>
            <Typography
              sx={{
                color: P.ink,
                fontWeight: 850,
                letterSpacing: "-.035em",
                fontSize: "1.03rem",
              }}
            >
              Altaf Ahmed<span style={{ color: P.mint }}>.</span>
            </Typography>
          </Box>
          <Stack
            direction="row"
            alignItems="center"
            spacing={{ md: 3, lg: 3.3 }}
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            {NAV.map((item) => (
              <Box
                component="a"
                key={item.label}
                href={item.href}
                sx={{
                  color: P.muted,
                  textDecoration: "none",
                  fontWeight: 650,
                  fontSize: ".86rem",
                  transition: "color .2s",
                  "&:hover": { color: P.mint },
                }}
              >
                {item.label}
              </Box>
            ))}
          </Stack>
          <Button
            href="mailto:altafshahna@gmail.com"
            endIcon={<ArrowOutwardRounded sx={{ fontSize: 17 }} />}
            sx={{
              ...secondaryBtn,
              display: { xs: "none", md: "flex" },
              py: 1,
              px: 1.9,
            }}
          >
            Let's talk
          </Button>
          <IconButton
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            sx={{
              display: { xs: "flex", md: "none" },
              color: P.ink,
              border: `1px solid ${P.line}`,
              borderRadius: "10px",
            }}
          >
            {open ? <CloseRounded /> : <MenuRounded />}
          </IconButton>
        </Box>
        <Collapse in={open}>
          <Box
            sx={{
              display: { md: "none" },
              pb: 2.5,
              borderTop: `1px solid ${P.line}`,
            }}
          >
            {NAV.map((item) => (
              <Box
                key={item.label}
                component="a"
                href={item.href}
                onClick={() => setOpen(false)}
                sx={{
                  display: "block",
                  color: P.ink,
                  fontWeight: 700,
                  textDecoration: "none",
                  py: 1.2,
                  px: 1,
                }}
              >
                {item.label}
              </Box>
            ))}
            <Button
              fullWidth
              href="mailto:altafshahna@gmail.com"
              sx={{ ...primaryBtn, mt: 1 }}
            >
              Contact me
            </Button>
          </Box>
        </Collapse>
      </Container>
    </Box>
  );
}

function FooterSocial({ item }) {
  const Icon = item.icon;
  return (
    <IconButton
      aria-label={item.label}
      component="a"
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        color: P.muted,
        border: `1px solid ${P.line}`,
        borderRadius: "10px",
        width: 43,
        height: 43,
        "&:hover": {
          color: P.mint,
          bgcolor: "rgba(130,231,209,.09)",
          borderColor: "rgba(130,231,209,.33)",
        },
      }}
    >
      <Icon size={17} />
    </IconButton>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [siteFilter, setSiteFilter] = useState("All");
  const visibleProjects = PROJECTS.filter(
    (project) => filter === "All" || project.category === filter,
  );
  const visibleLinks = SITE_LINKS.filter(
    (site) => siteFilter === "All" || site.group === siteFilter,
  );
  return (
    <Box
      id="top"
      sx={{
        minHeight: "100vh",
        bgcolor: P.bg,
        color: P.ink,
        overflowX: "clip",
      }}
    >
      <GlobalStyles
        styles={{
          "*, *::before, *::after": { boxSizing: "border-box" },
          html: { scrollBehavior: "smooth" },
          body: {
            margin: 0,
            background: P.bg,
            fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
          },
          "::selection": { background: P.mint, color: P.bg },
          "section[id]": { scrollMarginTop: "100px" },
          "@media (prefers-reduced-motion: reduce)": {
            html: { scrollBehavior: "auto" },
          },
        }}
      />
      <Navbar />

      {/* HERO: CSS-rendered graphic, no separate images or stock photos. */}
      <Box
        component="section"
        aria-label="Introduction"
        sx={{
          position: "relative",
          pt: { xs: 7, md: 10 },
          pb: { xs: 10, md: 12 },
          overflow: "hidden",
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: -340,
            left: "-16%",
            width: 780,
            height: 780,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(67,102,149,.23) 0%,transparent 66%)",
            pointerEvents: "none",
          }}
        />
        <Container
          maxWidth="lg"
          sx={{ maxWidth: "1190px !important", position: "relative" }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "minmax(0, 1.04fr) minmax(0, .96fr)",
              },
              gap: { xs: 5, md: 4 },
              alignItems: "center",
            }}
          >
            <FadeIn>
              <Box sx={{ maxWidth: 640 }}>
                <Box sx={{ ...pill, mb: 3 }}>
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      bgcolor: P.mint,
                      boxShadow: "0 0 0 4px rgba(130,231,209,.12)",
                    }}
                  />
                  Full-stack developer based in Saudi Arabia
                </Box>
                <Typography
                  component="p"
                  sx={{
                    color: P.muted,
                    fontSize: { xs: ".92rem", md: "1rem" },
                    fontWeight: 700,
                    mb: 2.1,
                    letterSpacing: ".03em",
                  }}
                >
                  Hi, I'm Altaf Ahmed.
                </Typography>
                <Typography
                  component="h1"
                  sx={{
                    color: P.ink,
                    fontSize: {
                      xs: "clamp(3rem, 10vw, 4.5rem)",
                      md: "clamp(3.4rem, 5.25vw, 5.2rem)",
                    },
                    lineHeight: 1.055,
                    fontWeight: 900,
                    letterSpacing: "-.069em",
                    mb: 3,
                  }}
                >
                  I build software for{" "}
                  <Box component="span" sx={{ color: P.mint }}>
                    the real work.
                  </Box>
                </Typography>
                <Typography
                  sx={{
                    color: P.muted,
                    lineHeight: 1.85,
                    fontSize: { xs: "1rem", md: "1.08rem" },
                    maxWidth: 535,
                  }}
                >
                  I work on web applications that help people get things done -
                  from internal operations and reporting tools to ERP screens
                  and customer-facing websites. Mostly React, Node.js and SQL.
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.6}
                  sx={{ mt: 3.7, alignItems: { xs: "stretch", sm: "center" } }}
                >
                  <Button
                    href="#projects"
                    endIcon={<ArrowForwardRounded />}
                    sx={primaryBtn}
                  >
                    Explore my work
                  </Button>
                  <Button
                    href={Resume}
                    download="Altaf_Ahmed_Resume.pdf"
                    startIcon={<DownloadRounded />}
                    sx={secondaryBtn}
                  >
                    Download CV
                  </Button>
                </Stack>
                <Stack
                  direction="row"
                  spacing={1.2}
                  alignItems="center"
                  sx={{ mt: 4.5 }}
                >
                  <Typography
                    sx={{
                      color: P.soft,
                      fontSize: ".76rem",
                      fontWeight: 700,
                      mr: 0.8,
                    }}
                  >
                    Find me on
                  </Typography>
                  {SOCIALS.map((item) => (
                    <FooterSocial key={item.label} item={item} />
                  ))}
                </Stack>
              </Box>
            </FadeIn>
            <HeroVisual />
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
              mt: { xs: 5, md: 4 },
              pt: 3.1,
              borderTop: `1px solid ${P.line}`,
            }}
          >
            <Typography
              sx={{
                color: P.soft,
                fontSize: ".75rem",
                fontWeight: 750,
                letterSpacing: ".11em",
              }}
            >
              WHAT I WORK WITH
            </Typography>
            <Stack
              direction="row"
              spacing={{ xs: 1.5, sm: 3.5 }}
              flexWrap="wrap"
              useFlexGap
              sx={{ color: "#C2CCDD", fontSize: ".84rem", fontWeight: 750 }}
            >
              <Stack direction="row" spacing={0.8} alignItems="center">
                <FaReact color={P.mint} /> <span>React</span>
              </Stack>
              <Stack direction="row" spacing={0.8} alignItems="center">
                <FaNodeJs color={P.mint} /> <span>Node.js</span>
              </Stack>
              <span>Express</span>
              <span>SQL</span>
              <span>Material UI</span>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* ABOUT */}
      <Box
        component="section"
        id="about"
        sx={{
          py: { xs: 8, md: 11 },
          bgcolor: "#0E1421",
          borderTop: `1px solid ${P.line}`,
          borderBottom: `1px solid ${P.line}`,
        }}
      >
        <Container maxWidth="lg" sx={{ maxWidth: "1190px !important" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "minmax(0, .83fr) minmax(0, 1.17fr)",
              },
              gap: { xs: 3.5, md: 9 },
            }}
          >
            <FadeIn>
              <SectionTitle
                eyebrow="A little about me"
                title="Practical software, carefully built."
              />
              <Typography
                sx={{ color: P.muted, lineHeight: 1.92, maxWidth: 455 }}
              >
                I'm a full-stack developer who enjoys turning everyday problems
                into clear, usable tools. My work covers frontend pages, backend
                APIs, database changes, reporting, and fixing things when they
                don't behave as expected.
              </Typography>
            </FadeIn>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              {ABOUT_CARDS.map((card, i) => (
                <FadeIn
                  key={card.number}
                  delay={i * 0.05}
                  sx={{ height: "100%" }}
                >
                  <Box
                    sx={{
                      height: "100%",
                      minHeight: 205,
                      position: "relative",
                      overflow: "hidden",
                      p: { xs: 2.7, sm: 3 },
                      bgcolor: P.surface,
                      border: `1px solid ${P.line}`,
                      borderRadius: "16px",
                      transition: "border-color .2s, transform .2s",
                      "&:hover": {
                        borderColor: `${card.color}66`,
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: "absolute",
                        width: 160,
                        height: 160,
                        right: -85,
                        top: -95,
                        borderRadius: "50%",
                        bgcolor: `${card.color}10`,
                        filter: "blur(18px)",
                      }}
                    />
                    <Typography
                      sx={{
                        color: card.color,
                        fontWeight: 900,
                        fontSize: ".76rem",
                        mb: 1.6,
                        letterSpacing: ".035em",
                      }}
                    >
                      {card.number} / {card.label}
                    </Typography>
                    <Typography
                      component="h3"
                      sx={{
                        color: P.ink,
                        fontSize: "1.07rem",
                        fontWeight: 850,
                        mb: 1.15,
                        lineHeight: 1.4,
                      }}
                    >
                      {card.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: P.muted,
                        lineHeight: 1.75,
                        fontSize: ".87rem",
                      }}
                    >
                      {card.description}
                    </Typography>
                  </Box>
                </FadeIn>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* PROJECTS */}
      <Box component="section" id="projects" sx={{ py: { xs: 9, md: 12 } }}>
        <Container maxWidth="lg" sx={{ maxWidth: "1190px !important" }}>
          <FadeIn>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", md: "flex-end" },
                flexDirection: { xs: "column", md: "row" },
                gap: 2.3,
                mb: 4.5,
              }}
            >
              <SectionTitle
                eyebrow="Selected work"
                title="A few things I've built."
                description="A mix of internal business applications and public websites. The illustrations give a feel for the work; they aren't screenshots of the live systems."
              />
              <Box
                sx={{
                  display: "flex",
                  gap: 0.8,
                  flexWrap: "wrap",
                  flexShrink: 0,
                  mb: { md: 5 },
                }}
                role="group"
                aria-label="Filter projects"
              >
                {["All", "Enterprise apps", "Websites"].map((name) => (
                  <Button
                    key={name}
                    onClick={() => setFilter(name)}
                    aria-pressed={filter === name}
                    sx={{
                      textTransform: "none",
                      minWidth: "auto",
                      borderRadius: "100px",
                      border:
                        filter === name
                          ? "1px solid rgba(130,231,209,.6)"
                          : `1px solid ${P.line}`,
                      bgcolor:
                        filter === name
                          ? "rgba(130,231,209,.14)"
                          : "transparent",
                      color: filter === name ? P.mint : P.muted,
                      fontSize: ".78rem",
                      fontWeight: 750,
                      px: 1.7,
                      py: 0.9,
                      "&:hover": { bgcolor: "rgba(130,231,209,.1)" },
                    }}
                  >
                    {name}
                  </Button>
                ))}
              </Box>
            </Box>
          </FadeIn>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0,1fr)",
                sm: "repeat(2, minmax(0,1fr))",
              },
              gap: { xs: 2, md: 2.7 },
            }}
          >
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </Box>
        </Container>
      </Box>

      {/* WEBSITES & APPLICATION LINKS */}
      <Box
        component="section"
        id="links"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#0E1421",
          borderTop: `1px solid ${P.line}`,
          borderBottom: `1px solid ${P.line}`,
        }}
      >
        <Container maxWidth="lg" sx={{ maxWidth: "1190px !important" }}>
          <FadeIn>
            <Box
              sx={{
                display: "flex",
                alignItems: { xs: "flex-start", md: "flex-end" },
                justifyContent: "space-between",
                gap: 3,
                flexDirection: { xs: "column", md: "row" },
                mb: 3.5,
              }}
            >
              <SectionTitle
                eyebrow="Websites & apps"
                title="Explore the websites and systems."
                description="Direct links to company websites, business apps, ERP and insurance demos. Some portals may require a user account."
              />
              <Typography
                sx={{
                  border: `1px solid ${P.line}`,
                  borderRadius: "100px",
                  px: 1.6,
                  py: 0.85,
                  color: P.mint,
                  fontWeight: 800,
                  fontSize: ".76rem",
                  flexShrink: 0,
                  mb: { md: 5 },
                }}
              >
                {SITE_LINKS.length} links
              </Typography>
            </Box>
          </FadeIn>
          <Box
            role="group"
            aria-label="Filter website links"
            sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 3.6 }}
          >
            {["All", "Websites", "Apps & ERP", "iNube demos"].map((name) => (
              <Button
                key={name}
                onClick={() => setSiteFilter(name)}
                aria-pressed={siteFilter === name}
                sx={{
                  textTransform: "none",
                  borderRadius: "100px",
                  px: 1.8,
                  py: 0.9,
                  fontSize: ".8rem",
                  fontWeight: 750,
                  color: siteFilter === name ? "#08201C" : P.muted,
                  bgcolor:
                    siteFilter === name ? P.mint : "rgba(255,255,255,.035)",
                  border: `1px solid ${siteFilter === name ? P.mint : P.line}`,
                  "&:hover": {
                    bgcolor:
                      siteFilter === name ? "#A4F4DF" : "rgba(130,231,209,.09)",
                  },
                }}
              >
                {name}
              </Button>
            ))}
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0,1fr))",
                md: "repeat(3, minmax(0,1fr))",
              },
              gap: 2,
            }}
          >
            {visibleLinks.map((item, index) => (
              <SiteCard key={item.href} item={item} index={index} />
            ))}
          </Box>
          <Typography
            sx={{ color: P.soft, mt: 3.2, fontSize: ".77rem", lineHeight: 1.7 }}
          >
            Some URLs lead to internal dashboards or older UAT login pages.
            Availability and sign-in requirements depend on the service owner.
          </Typography>
        </Container>
      </Box>

      {/* EXPERIENCE */}
      <Box
        component="section"
        id="experience"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#0E1421",
          borderTop: `1px solid ${P.line}`,
          borderBottom: `1px solid ${P.line}`,
        }}
      >
        <Container maxWidth="lg" sx={{ maxWidth: "1190px !important" }}>
          <FadeIn>
            <SectionTitle
              eyebrow="My background"
              title="Experience"
              description="Most of my recent work has involved building and maintaining applications for actual business processes."
            />
          </FadeIn>
          <Box
            sx={{
              ml: { xs: 0.5, md: 2 },
              borderLeft: "1px solid rgba(130,231,209,.35)",
              pl: { xs: 2.8, md: 4.2 },
              position: "relative",
              display: "grid",
              gap: 4,
            }}
          >
            <FadeIn>
              <Box
                sx={{
                  position: "relative",
                  p: { xs: 2.5, md: 3.5 },
                  borderRadius: "16px",
                  bgcolor: P.surface,
                  border: `1px solid ${P.line}`,
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: 29,
                    left: { xs: -35, md: -51 },
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: P.mint,
                    boxShadow: "0 0 0 5px #0E1421",
                  }}
                />
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  spacing={1}
                  sx={{ mb: 1 }}
                >
                  <Typography
                    component="h3"
                    sx={{ fontSize: "1.16rem", fontWeight: 850, color: P.ink }}
                  >
                    Software Developer · Industrial Well Solutions
                  </Typography>
                  <Typography
                    sx={{
                      color: P.mint,
                      fontSize: ".78rem",
                      fontWeight: 800,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Sep 2025 - Present
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    color: P.muted,
                    fontSize: ".92rem",
                    lineHeight: 1.83,
                    mb: 1.8,
                  }}
                >
                  Full-stack development and IT support for business and
                  field-operations tools.
                </Typography>
                <Box
                  component="ul"
                  sx={{
                    m: 0,
                    pl: 2.3,
                    color: P.muted,
                    fontSize: ".9rem",
                    lineHeight: 1.87,
                    "& li": { mb: 0.7 },
                    "& li::marker": { color: P.mint },
                  }}
                >
                  <li>
                    Built and updated React / MUI pages and Express APIs for
                    maintenance, journey management, HSE and diesel tracking.
                  </li>
                  <li>
                    Worked on permission-based access, validations, PDF and
                    Excel reports, file uploads, and scheduled email
                    notifications.
                  </li>
                  <li>
                    Made basic Odoo 15-to-18 changes such as adding links, page
                    navigation, variables, fields and columns, displaying data,
                    and adjusting PDF layouts.
                  </li>
                  <li>
                    Handled application bugs, deployment setup and day-to-day
                    software / IT troubleshooting.
                  </li>
                </Box>
              </Box>
            </FadeIn>
            <FadeIn>
              <Box
                sx={{
                  position: "relative",
                  p: { xs: 2.5, md: 3.5 },
                  borderRadius: "16px",
                  bgcolor: P.surface,
                  border: `1px solid ${P.line}`,
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: 29,
                    left: { xs: -35, md: -51 },
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: P.blue,
                    boxShadow: "0 0 0 5px #0E1421",
                  }}
                />
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  spacing={1}
                  sx={{ mb: 1 }}
                >
                  <Typography
                    component="h3"
                    sx={{ fontSize: "1.16rem", fontWeight: 850, color: P.ink }}
                  >
                    Software Engineer · iNube Software Solutions
                  </Typography>
                  <Typography
                    sx={{
                      color: P.blue,
                      fontSize: ".78rem",
                      fontWeight: 800,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Sep 2022 - Jun 2024
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    color: P.muted,
                    fontSize: ".92rem",
                    lineHeight: 1.83,
                    mb: 1.8,
                  }}
                >
                  Worked on insurance-related web applications as part of a
                  development team.
                </Typography>
                <Box
                  component="ul"
                  sx={{
                    m: 0,
                    pl: 2.3,
                    color: P.muted,
                    fontSize: ".9rem",
                    lineHeight: 1.87,
                    "& li": { mb: 0.7 },
                    "& li::marker": { color: P.blue },
                  }}
                >
                  <li>
                    Built React screens and connected them to backend APIs and
                    SQL data.
                  </li>
                  <li>
                    Worked on insurance modules, validations, reporting screens
                    and troubleshooting.
                  </li>
                  <li>
                    Used Git and Azure Boards to track changes and coordinate
                    with the team.
                  </li>
                </Box>
                <Stack
                  direction="row"
                  spacing={1}
                  flexWrap="wrap"
                  useFlexGap
                  sx={{ mt: 2 }}
                >
                  {[
                    {
                      label: "iNube Website",
                      href: "https://www.inubesolutions.com",
                    },
                    {
                      label: "B2B Demo",
                      href: "http://uat.protectivemicro.com/pages/login-page",
                    },
                    {
                      label: "B2C Demo",
                      href: "http://uat.protectivemicro.com/Nepal/B2CLogin",
                    },
                  ].map((link) => (
                    <Box
                      key={link.href}
                      component="a"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: P.blue,
                        border: "1px solid rgba(131,185,255,.28)",
                        borderRadius: "9px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.6,
                        px: 1.3,
                        py: 0.85,
                        fontSize: ".75rem",
                        fontWeight: 800,
                        textDecoration: "none",
                        "&:hover": { bgcolor: "rgba(131,185,255,.09)" },
                      }}
                    >
                      {link.label}
                      <ArrowOutwardRounded sx={{ fontSize: 15 }} />
                    </Box>
                  ))}
                </Stack>
              </Box>
            </FadeIn>
          </Box>
        </Container>
      </Box>

      {/* SKILLS */}
      <Box component="section" id="skills" sx={{ py: { xs: 9, md: 12 } }}>
        <Container maxWidth="lg" sx={{ maxWidth: "1190px !important" }}>
          <FadeIn>
            <SectionTitle
              eyebrow="Toolkit"
              title="Tools I use in real projects."
              description="Mostly technologies and everyday development tasks I've worked with, rather than an exhaustive list of buzzwords."
            />
          </FadeIn>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              gap: 2,
            }}
          >
            {SKILLS.map((group, i) => (
              <FadeIn
                key={group.title}
                delay={i * 0.06}
                sx={{ height: "100%" }}
              >
                <Box
                  sx={{
                    height: "100%",
                    bgcolor: P.surface,
                    border: `1px solid ${P.line}`,
                    borderRadius: "16px",
                    p: 3,
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.1}
                    sx={{ mb: 2.4 }}
                  >
                    <Box
                      sx={{
                        width: 30,
                        height: 30,
                        display: "grid",
                        placeItems: "center",
                        borderRadius: "9px",
                        bgcolor:
                          i % 2
                            ? "rgba(182,168,255,.12)"
                            : "rgba(130,231,209,.12)",
                        color: i % 2 ? P.violet : P.mint,
                        fontSize: ".77rem",
                        fontWeight: 900,
                      }}
                    >
                      0{i + 1}
                    </Box>
                    <Typography
                      component="h3"
                      sx={{ color: P.ink, fontSize: "1rem", fontWeight: 850 }}
                    >
                      {group.title}
                    </Typography>
                  </Stack>
                  <Box sx={{ display: "flex", gap: 0.9, flexWrap: "wrap" }}>
                    {group.items.map((name) => (
                      <Box
                        key={name}
                        sx={{
                          color: "#C1CBD9",
                          border: `1px solid ${P.line}`,
                          borderRadius: "9px",
                          px: 1.25,
                          py: 0.9,
                          bgcolor: "rgba(255,255,255,.035)",
                          fontSize: ".79rem",
                          fontWeight: 650,
                        }}
                      >
                        {name}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </FadeIn>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CONTACT */}
      <Box
        component="section"
        id="contact"
        sx={{ pb: { xs: 8, md: 11 }, pt: { xs: 4, md: 6 } }}
      >
        <Container maxWidth="lg" sx={{ maxWidth: "1190px !important" }}>
          <FadeIn>
            <Box
              sx={{
                position: "relative",
                p: { xs: 3.5, sm: 5, md: 7 },
                border: "1px solid rgba(130,231,209,.24)",
                borderRadius: "23px",
                background:
                  "radial-gradient(circle at 85% 10%, rgba(130,231,209,.17),transparent 40%),linear-gradient(135deg,#1A2735,#101827 65%)",
                overflow: "hidden",
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  right: "-7%",
                  top: "-42%",
                  width: 330,
                  height: 330,
                  border: "1px solid rgba(130,231,209,.18)",
                  borderRadius: "50%",
                }}
              />
              <Box sx={{ position: "relative", maxWidth: 690 }}>
                <Eyebrow>Get in touch</Eyebrow>
                <Typography
                  component="h2"
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: "2.1rem", sm: "2.9rem", md: "3.4rem" },
                    letterSpacing: "-.055em",
                    lineHeight: 1.12,
                    color: P.ink,
                  }}
                >
                  Have something you're working on?
                </Typography>
                <Typography
                  sx={{
                    color: "#B5C1D0",
                    mt: 2,
                    fontSize: "1rem",
                    lineHeight: 1.85,
                  }}
                >
                  I'm always happy to talk about development work, a new role,
                  or an idea that needs building.
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  sx={{ mt: 3.4, alignItems: { xs: "stretch", sm: "center" } }}
                >
                  <Button
                    href="mailto:altafshahna@gmail.com"
                    startIcon={<MailOutlineRounded />}
                    endIcon={<NorthEastRounded />}
                    sx={primaryBtn}
                  >
                    Email me
                  </Button>
                  <Button
                    component="a"
                    href="tel:+966504163850"
                    sx={secondaryBtn}
                  >
                    +966 50 416 3850
                  </Button>
                </Stack>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  sx={{ mt: 3 }}
                >
                  <LocationOnOutlined sx={{ color: P.mint, fontSize: 18 }} />
                  <Typography sx={{ color: "#B7C3D5", fontSize: ".84rem" }}>
                    Based in Saudi Arabia
                  </Typography>
                </Stack>
              </Box>
            </Box>
          </FadeIn>
        </Container>
      </Box>

      <Box
        component="footer"
        sx={{ py: 3.5, borderTop: `1px solid ${P.line}` }}
      >
        <Container maxWidth="lg" sx={{ maxWidth: "1190px !important" }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            spacing={2}
          >
            <Typography sx={{ color: P.muted, fontSize: ".83rem" }}>
              © {new Date().getFullYear()} Altaf Ahmed. Built with React.
            </Typography>
            <Stack direction="row" spacing={2.5}>
              {SOCIALS.map((item) => (
                <Box
                  key={item.label}
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: P.muted,
                    fontSize: ".82rem",
                    fontWeight: 750,
                    textDecoration: "none",
                    "&:hover": { color: P.mint },
                  }}
                >
                  {item.label}
                </Box>
              ))}
              <Box
                component="a"
                href="#top"
                sx={{
                  color: P.mint,
                  fontSize: ".82rem",
                  fontWeight: 850,
                  textDecoration: "none",
                }}
              >
                Back to top ↑
              </Box>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
