/**
 * Net Desire Technologies — Products & Solutions Data
 * JSON-driven, CMS-ready product catalogue
 *
 * HOW TO EDIT: Update this file to add/modify/remove products.
 * The products.html page reads this data dynamically.
 */

const PRODUCTS_DATA = {
  categories: [
    {
      id: "cybersecurity",
      title: "Cybersecurity Solutions",
      icon: "🛡️",
      tagline: "Protect. Detect. Respond.",
      headerClass: "pcc-header--cyber",
      description: "Comprehensive cybersecurity solutions to defend your business against modern threats, ensuring data integrity and regulatory compliance.",
      vendors: [],
      services: [
        { name: "Firewall Solutions", icon: "🔥", desc: "Next-generation firewall implementation and management protecting your network perimeter." },
        { name: "Endpoint Security", icon: "💻", desc: "Comprehensive endpoint protection for all devices including EDR and device management." },
        { name: "Email Security", icon: "📧", desc: "Advanced email protection blocking phishing, malware, and business email compromise attacks." },
        { name: "Data Loss Prevention", icon: "🔐", desc: "DLP solutions monitoring and preventing unauthorized data exfiltration." },
        { name: "Security Audits", icon: "🔍", desc: "Comprehensive security assessments identifying vulnerabilities before attackers do." },
        { name: "SIEM Solutions", icon: "📊", desc: "Security Information and Event Management for real-time threat detection." }
      ]
    },
    {
      id: "cloud",
      title: "Cloud & Microsoft 365",
      icon: "☁️",
      tagline: "Migrate. Manage. Optimize.",
      headerClass: "pcc-header--cloud",
      description: "Seamlessly migrate to and manage cloud platforms with security and compliance at the forefront of every deployment.",
      vendors: ["Microsoft 365", "Azure"],
      services: [
        { name: "M365 Licensing", icon: "📋", desc: "Authorized Microsoft 365 licensing — Business Basic, Standard, Premium and Enterprise plans." },
        { name: "Cloud Migration", icon: "🚀", desc: "Seamless migration of on-premises workloads to Azure and Microsoft 365." },
        { name: "M365 Backup", icon: "💾", desc: "Dedicated M365 backup protecting Exchange Online, SharePoint, Teams, and OneDrive." },
        { name: "Hybrid Architecture", icon: "🔀", desc: "Design and implement hybrid cloud environments that bridge on-premises and cloud." },
        { name: "Teams Deployment", icon: "🤝", desc: "Full Microsoft Teams rollout with governance, compliance, and security configurations." },
        { name: "Managed Cloud Services", icon: "⚙️", desc: "Ongoing cloud management, optimization, and cost governance." }
      ]
    },
    {
      id: "backup",
      title: "Backup & Recovery",
      icon: "💾",
      tagline: "Backup. Verify. Recover.",
      headerClass: "pcc-header--backup",
      description: "Enterprise-grade backup and disaster recovery ensuring your critical business data is always protected and recoverable.",
      vendors: ["Acronis", "Veeam", "Veritas"],
      vendorDetails: [
        {
          name: "Acronis",
          icon: "💾",
          type: "Cyber Protection Platform",
          desc: "Acronis delivers world-class cyber protection by uniquely combining data protection and cybersecurity in a single, integrated solution trusted by millions worldwide.",
          features: [
            "Full image backup & bare metal recovery",
            "Cloud & local backup options",
            "Ransomware protection with AI-based detection",
            "Microsoft 365 & Google Workspace backup",
            "Centralized multi-tenant management console",
            "Instant restore to any hardware or VM"
          ]
        },
        {
          name: "Veeam",
          icon: "🗄️",
          type: "Data Backup & Recovery",
          desc: "Global leader in data backup, recovery, and data management for hybrid and multi-cloud environments. Trusted by 82% of Fortune 500 companies.",
          features: [
            "Virtual & physical workload backup",
            "Multi-cloud backup (AWS, Azure, Google Cloud)",
            "Instant VM recovery — seconds, not hours",
            "Veeam ONE monitoring & analytics",
            "Immutable backups for ransomware protection",
            "RESTful API for automation & integration"
          ]
        },
        {
          name: "Veritas",
          icon: "🔒",
          type: "Enterprise Data Protection",
          desc: "Enterprise data protection and availability solutions trusted by thousands of organizations worldwide for over 30 years. Industry standard for mission-critical environments.",
          features: [
            "NetBackup enterprise backup & recovery",
            "Backup Exec for Windows environments",
            "Alta View — intelligent data insight",
            "High availability & clustering",
            "Multi-cloud data management platform",
            "Compliance & eDiscovery ready"
          ]
        }
      ]
    },
    {
      id: "storage",
      title: "Storage Solutions",
      icon: "🗄️",
      tagline: "Store. Share. Scale.",
      headerClass: "pcc-header--storage",
      description: "Scalable network-attached storage and software-defined storage solutions for businesses of all sizes.",
      vendors: ["Synology", "QNAP"],
      vendorDetails: [
        {
          name: "Synology",
          icon: "📦",
          type: "NAS & Cloud Storage",
          desc: "Synology specializes in network-attached storage providing an intuitive, feature-rich platform for businesses to centralize data storage, collaboration, and backup.",
          features: [
            "DiskStation NAS for SME & enterprise",
            "Synology Drive — private cloud server",
            "Surveillance Station for IP cameras",
            "High-availability cluster configuration",
            "Hybrid cloud backup integration",
            "Active Backup Suite — free license included"
          ]
        },
        {
          name: "QNAP",
          icon: "🖧",
          type: "Smart Storage & Edge Computing",
          desc: "QNAP delivers high-performance NAS solutions combining powerful storage with networking, virtualization, and edge computing for maximum business flexibility.",
          features: [
            "TurboNAS enterprise NAS systems",
            "QuTS Hero — ZFS-based enterprise OS",
            "Software Defined Storage (SDS)",
            "Virtualization Station for VMs",
            "10GbE & high-speed networking ready",
            "WORM storage for compliance"
          ]
        }
      ]
    },
    {
      id: "infrastructure",
      title: "IT Infrastructure & Hardware",
      icon: "🖥️",
      tagline: "Design. Deploy. Support.",
      headerClass: "pcc-header--infra",
      description: "End-to-end IT infrastructure design, procurement, deployment, and support forming the reliable backbone of your business operations.",
      vendors: [],
      services: [
        { name: "Server Solutions", icon: "🖥️", desc: "Enterprise server procurement, deployment and ongoing management for all workloads." },
        { name: "Network Design", icon: "🌐", desc: "LAN/WAN design, implementation, and optimization for maximum performance and security." },
        { name: "Workstation Supply", icon: "💻", desc: "Business-grade workstation and laptop procurement with full warranty and support." },
        { name: "UPS & Power", icon: "⚡", desc: "Uninterruptible power supply solutions protecting your infrastructure from outages." },
        { name: "Structured Cabling", icon: "🔌", desc: "Professional structured cabling design and installation for modern offices." },
        { name: "IT Procurement", icon: "🛒", desc: "Competitive pricing on all major IT brands with genuine products and full warranty." }
      ]
    },
    {
      id: "managed",
      title: "Managed IT Services",
      icon: "🔧",
      tagline: "Monitor. Support. Optimize.",
      headerClass: "pcc-header--managed",
      description: "Proactive IT management keeping your systems healthy, secure, and optimized — so you can focus on growing your business.",
      vendors: [],
      services: [
        { name: "24/7 Monitoring", icon: "👁️", desc: "Round-the-clock system monitoring with instant alerting and escalation protocols." },
        { name: "Remote Support", icon: "🖥️", desc: "Expert remote technical support with fast response times and first-call resolution." },
        { name: "Onsite Support", icon: "🤝", desc: "Scheduled and emergency onsite visits by certified engineers." },
        { name: "Patch Management", icon: "🔄", desc: "Automated patch management ensuring all systems are up-to-date and secure." },
        { name: "Backup Monitoring", icon: "💾", desc: "Proactive backup monitoring and verification — guaranteeing recovery capability." },
        { name: "IT Strategy Consulting", icon: "📋", desc: "Technology roadmap planning aligned with your business growth objectives." }
      ]
    }
  ]
};

// Make available globally
window.PRODUCTS_DATA = PRODUCTS_DATA;
