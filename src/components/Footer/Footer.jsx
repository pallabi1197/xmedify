import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Divider from "@mui/material/Divider";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import PinterestIcon from "@mui/icons-material/Pinterest";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import styles from "./Footer.module.css";
import logo from "../../assets/Group 7.png";

const col1Links = [
  "About Us",
  "Our Pricing",
  "Our Gallery",
  "Appointment",
  "Privacy Policy",
];
const col2Links = [
  "Orthology",
  "Neurology",
  "Dental Care",
  "Opthalmology",
  "Cardiology",
];
const col3Links = [
  "About Us",
  "Our Pricing",
  "Our Gallery",
  "Appointment",
  "Privacy Policy",
];

const socialButtons = [
  { icon: <FacebookIcon fontSize="small" />, label: "Facebook" },
  { icon: <TwitterIcon fontSize="small" />, label: "Twitter" },
  { icon: <YouTubeIcon fontSize="small" />, label: "YouTube" },
  { icon: <PinterestIcon fontSize="small" />, label: "Pinterest" },
];

function NavList({ links }) {
  return (
    <Box component="ul" className={styles.navList}>
      {links.map((item) => (
        <Box component="li" key={item} className={styles.navItem}>
          <Link href="#" className={styles.navLink} underline="none">
            <ChevronRightIcon className={styles.chevron} />
            {item}
          </Link>
        </Box>
      ))}
    </Box>
  );
}

export default function Footer() {
  return (
    <Box component="footer" className={styles.footer}>
      <Container maxWidth="lg" className={styles.container}>
        {/* ── TOP GRID ── */}
        <Grid container spacing={4} className={styles.topGrid}>
          {/* Brand column */}
          <Grid item xs={12} sm={6} md={3} className={styles.brandCol}>
            {/* Logo */}
            <Box className={styles.logo}>
              <Link to="/">
                <img src={logo} alt="logo" height={27} />
              </Link>
            </Box>

            {/* Social icons */}
            <Box className={styles.socialRow}>
              {socialButtons.map(({ icon, label }) => (
                <IconButton
                  key={label}
                  aria-label={label}
                  className={styles.socialBtn}
                  size="small"
                >
                  {icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Link columns */}
          <Grid item xs={6} sm={3} md={3}>
            <NavList links={col1Links} />
          </Grid>

          <Grid item xs={6} sm={3} md={3}>
            <NavList links={col2Links} />
          </Grid>

          <Grid item xs={6} sm={3} md={3} className={styles.hideOnMobile}>
            <NavList links={col3Links} />
          </Grid>
        </Grid>

        {/* ── DIVIDER ── */}
        <Divider className={styles.divider} />

        {/* ── COPYRIGHT ── */}
        <Box className={styles.bottomBar}>
          <Typography className={styles.copyright}>
            Copyright ©2023 Surya Nursing Home.com. All Rights Reserved
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
