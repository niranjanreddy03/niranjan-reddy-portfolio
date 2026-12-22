export const projects = [
  {
    title: "TheVaultSentry",
    description: "A tool for spotting exposed credentials in source code and turning findings into a clear risk review.",
    stack: ["Secret scanning", "Credential detection", "Risk review"],
    category: "Blue Team",
    githubHref: "https://github.com/niranjanreddy03/valutsentrynew",
  },
  {
    title: "AWS Cloud Security Practice",
    description: "Hands-on infrastructure work around IAM, secure configuration, and cloud networking foundations.",
    stack: ["AWS", "IAM", "Configuration"],
    category: "Cloud Security",
    githubHref: "https://github.com/niranjanreddy03/thevaultsentry-aws-infrastructure",
  },
  {
    title: "SOC Threat Detection Simulation",
    description: "A simulated analyst workflow covering log review, alert investigation, and incident documentation.",
    stack: ["SOC", "Log analysis", "Incident response"],
    category: "Blue Team",
    githubHref: "https://github.com/niranjanreddy03",
  },
  {
    title: "Blue Team Security Lab",
    description: "A defensive lab for monitoring, exposure review, alert handling, and threat mitigation practice.",
    stack: ["Monitoring", "Alert triage", "Defense"],
    category: "Blue Team",
    githubHref: "https://github.com/niranjanreddy03",
  },
];

export const capabilities = [
  {
    title: "Cloud operations",
    basis: "L1 Cloud Engineer Trainee",
    skills: [
      { name: "Service monitoring", example: "Compare a service alert with recent logs to narrow down when the issue began." },
      { name: "AWS access review", example: "Read an IAM policy and check whether its permissions fit the task." },
      { name: "Linux troubleshooting", example: "Check service status, disk space, and logs when an application stops responding." },
    ],
  },
  {
    title: "Network security",
    basis: "CompTIA Security+ · CNSP",
    skills: [
      { name: "Packet analysis", example: "Follow a DNS request and its response in Wireshark to investigate a connectivity problem." },
      { name: "Network segmentation", example: "Trace which services need to communicate across a network boundary." },
      { name: "Firewall rule review", example: "Compare a rule’s source, destination, and port with the access a service needs." },
    ],
  },
  {
    title: "Vulnerability assessment",
    basis: "CompTIA PenTest+ · CNVP",
    skills: [
      { name: "Assessment scoping", example: "Define the systems, permissions, and limits of a lab assessment before testing." },
      { name: "Finding prioritization", example: "Review a finding alongside the affected asset’s exposure and business impact." },
      { name: "Remediation reporting", example: "Document the evidence, proposed fix, and checks needed to confirm resolution." },
    ],
  },
  {
    title: "Security operations",
    basis: "CompTIA Security+ · TryHackMe labs",
    skills: [
      { name: "Log correlation", example: "Compare timestamps and account names across authentication and application logs." },
      { name: "Alert triage", example: "Use surrounding events to decide whether a lab alert needs further investigation." },
      { name: "Incident handoff", example: "Summarize what happened, what the evidence shows, and what still needs investigation." },
    ],
  },
  {
    title: "Digital forensics",
    basis: "Digital Forensics Investigator",
    skills: [
      { name: "Evidence handling", example: "Record where a file came from and verify that the analysis copy matches the original." },
      { name: "Timeline analysis", example: "Order file and log timestamps to reconstruct the sequence of events." },
      { name: "Investigation notes", example: "Link each conclusion to a specific artifact and flag gaps in the evidence." },
    ],
  },
  {
    title: "Python scripting",
    basis: "Python Programming",
    skills: [
      { name: "Log parsing", example: "Extract timestamps and event types from a log file for review." },
      { name: "Data summarization", example: "Group repeated events and count occurrences to spot patterns." },
      { name: "Report automation", example: "Write filtered results to a CSV file so another analyst can review them." },
    ],
  },
];

export const credentials = [
  { title: "CompTIA PenTest+", issuer: "CompTIA", href: "https://cp.certmetrics.com/CompTIA/en/public/verify/credential/37b02fce17284eaa8479ba5fa3c356c2", label: "Verify credential" },
  { title: "CompTIA Network Security Professional – CNSP Stackable Certification", issuer: "CompTIA", href: "https://www.credly.com/badges/fe215130-39a9-42b9-84b5-9a299ae4ac3b/public_url", label: "Verify credential" },
  { title: "CompTIA Network Vulnerability Assessment Professional – CNVP Stackable Certification", issuer: "CompTIA", href: "https://www.credly.com/badges/e395ca36-47d6-47a2-aae7-1928529d6632/public_url", label: "Verify credential" },
  { title: "CompTIA CSAP", issuer: "CompTIA", href: "https://www.credly.com/badges/081f96b5-67c6-412a-ba79-50eb0b423be7/public_url", label: "Verify credential" },
  { title: "CompTIA Cysa+", issuer: "CompTIA", href: "https://cp.certmetrics.com/CompTIA/en/public/verify/credential/f0f44036a7da49f4853e84830e8e0739", label: "Verify credential" },
  { title: "CompTIA Security+", issuer: "CompTIA", href: "https://cp.certmetrics.com/CompTIA/en/public/verify/credential/dcf14d550c744348aaa30a55a64c9816", label: "Verify credential" },
  { title: "Digital Forensics Investigator", issuer: "Quick Heal Academy", href: "/certificates/quick-heal-digital-forensics-investigator.pdf", label: "Certificate" },
  { title: "TryHackMe Security Engineer", issuer: "TryHackMe", href: "https://tryhackme.com/certificate/THM-M4ZJGH1XU5", label: "Verify credential" },
  { title: "Python Programming", issuer: "CipherSchools", href: "https://www.cipherschools.com/certificate/preview?id=687db9bf3eaa79325b2d2a24", label: "Certificate" },
];

export const experiences = [
  { title: "L1 Cloud Engineer Trainee", company: "Globusphere", type: "Dec–Present", detail: "Learning how to monitor cloud services and troubleshoot common support issues." },
  { title: "Operations Intern", company: "Springworks", type: "Jul–Sep", detail: "Supported daily operations by tracking tasks and following up with the team on open items." },
  { title: "TryHackMe & security labs", type: "Ongoing practice", detail: "Defensive security, Linux, and network investigation exercises." },
];

export const journeySteps = [
  { phase: "Undergraduate · 7th semester", title: "Lovely Professional University", detail: "Computer Science and Engineering, specializing in Cybersecurity. Currently in the 7th semester." },
  { phase: "Classes 11–12", title: "BGS International Residential School", detail: "Higher secondary education." },
  { phase: "Class 10", title: "V V Model School", detail: "Class 10 schooling in Anantapur." },
  { phase: "Classes 6–9", title: "Akshara International School", detail: "Schooling from Class 6 through Class 9 in Anantapur." },
];
