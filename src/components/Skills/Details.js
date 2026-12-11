import React from "react";
import Label from "./Label";
import { motion } from "framer-motion";
import { Reveal } from "../Common/Reveal";

const Details = () => {
  return (
    <div className="flex flex-col text-left pt-5">
      <motion.h2
        initial={{ x: -50, opacity: 0 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-medium text-lg text-amber-500 dark:text-amber-200 mt-5 mb-1"
      >
        <Reveal width="100%">Programming Languages</Reveal>
      </motion.h2>
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap gap-2"
      >
        <Label indicator={90}>TypeScript</Label>
        <Label indicator={90}>JavaScript</Label>
        <Label indicator={90}>Python</Label>
        <Label indicator={80}>SQL</Label>
        <Label indicator={85}>HTML/CSS</Label>
        <Label indicator={70}>C++</Label>
        <Label indicator={70}>C#</Label>
        <Label indicator={70}>Java</Label>
        <Label indicator={70}>Swift</Label>
      </motion.div>

      <motion.h2
        initial={{ x: -50, opacity: 0 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-medium text-lg text-amber-500 dark:text-amber-200 mt-5 mb-1"
      >
        <Reveal width="100%">Technologies</Reveal>
      </motion.h2>
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap gap-2"
      >
        <Label indicator={95}>React.js</Label>
        <Label indicator={95}>Next.js</Label>
        <Label indicator={90}>React Native</Label>
        <Label indicator={85}>Node.js</Label>
        <Label indicator={80}>Express.js</Label>
        <Label indicator={80}>Redux</Label>
        <Label indicator={80}>Tailwind CSS</Label>
        <Label indicator={75}>Angular</Label>
        <Label indicator={75}>Bootstrap</Label>
        <Label indicator={70}>jQuery</Label>
        <Label indicator={75}>.NET (MAUI)</Label>
        <Label indicator={75}>Flask</Label>
        <Label indicator={75}>FastAPI</Label>
        <Label indicator={75}>Pytest</Label>
        <Label indicator={85}>Supabase/PostgreSQL</Label>
        <Label indicator={80}>MongoDB</Label>
        <Label indicator={80}>MySQL</Label>
        <Label indicator={75}>MSSQL</Label>
        <Label indicator={75}>DynamoDB</Label>
      </motion.div>

      <motion.h2
        initial={{ x: -50, opacity: 0 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-medium text-lg text-amber-500 dark:text-amber-200 mt-5 mb-1"
      >
        <Reveal width="100%">Softwares and Tools</Reveal>
      </motion.h2>
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap gap-2"
      >
        <Label indicator={90}>Git</Label>
        <Label indicator={90}>GitHub Actions</Label>
        <Label indicator={100}>VS Code</Label>
        <Label indicator={90}>Claude Code</Label>
        <Label indicator={80}>Codex</Label>
        <Label indicator={85}>AWS</Label>
        <Label indicator={75}>Google Cloud</Label>
        <Label indicator={70}>Azure</Label>
        <Label indicator={90}>Firebase</Label>
        <Label indicator={80}>Vercel</Label>
        <Label indicator={75}>Docker</Label>
        <Label indicator={80}>Postman</Label>
        <Label indicator={75}>Stripe</Label>
        <Label indicator={70}>WordPress</Label>
        <Label indicator={70}>Figma</Label>
        <Label indicator={75}>Jira</Label>
        <Label indicator={70}>Slack</Label>
        <Label indicator={70}>Trello</Label>

      </motion.div>
    </div>
  );
};

export default Details;
