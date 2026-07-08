import React, { useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import floatImage from "../../../assets/div.stylish-shape-icon.png";
import faqBanner from "../../../assets/div.elementor-widget-wrap.png";
import styles from "./FAQs.module.css";

const FAQs = () => {
  const [expanded, setExpanded] = useState(false);

  const faqs = [
    {
      question: "Why choose our medical for your family?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      question: "Why we are different from others?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      question: "Trusted & experience senior care & love",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      question: "How to get appointment for emergency cases?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

  const handleChange = (panel) => (_, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Typography className={styles.subTitle}>
          Get Your Answer
        </Typography>

        <Typography className={styles.title}>
          Frequently Asked Questions
        </Typography>

        <Grid container spacing={8}>
          <Grid item xs={12} md={6}>
            <div className={styles.imageWrapper}>
              <img
                src={faqBanner}
                alt="FAQ Banner"
                className={styles.bannerImage}
              />



              <div className={styles.floatingBadge}>
              <img
                src={floatImage}
                alt="FloatImage"
                className={styles.bannerImage}
              />
              </div>
            </div>
          </Grid>

          <Grid item xs={12} md={6} className={styles.faq}>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                expanded={expanded === index}
                onChange={handleChange(index)}
                elevation={0}
                disableGutters
                className={styles.accordion}
              >
                <AccordionSummary
                  className={styles.accordionSummary}
                  classes={{
                    content: styles.accordionContent,
                  }}
                  expandIcon={
                    expanded === index ? (
                      <RemoveIcon sx={{ color: "#3aa3ff" }} />
                    ) : (
                      <AddIcon sx={{ color: "#3aa3ff" }} />
                    )
                  }
                >
                  <Typography className={styles.question}>
                    {faq.question}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails>
                  <Typography className={styles.answer}>
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default FAQs;