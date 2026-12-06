export interface ProjectCase {
  title: string
  kind: 'Production' | 'Lab / learning'
  accent: string // card colour
  problem: string
  flow: string[] // sanitized architecture, left to right
  stack: string[]
  work: string[]
  repo?: string
}

// Production items are sanitized: no internal configs, account IDs or customer information.
export const projectCases: ProjectCase[] = [
  {
    title: 'AWS Multi-Tenant Cloud Migration',
    accent: '#FF9900',
    kind: 'Production',
    problem:
      'Move an on-premises .NET/IIS platform serving 400+ tenants to AWS in phases, without breaking application, database or shared-file dependencies.',
    flow: ['On-prem .NET/IIS', 'EC2 (Windows Server)', 'RDS Custom for SQL Server', 'EFS + FSx for ONTAP'],
    stack: ['EC2', 'RDS Custom', 'EFS', 'FSx for NetApp ONTAP', 'SMB', 'PowerShell'],
    work: [
      'Coordinated dependencies across application modules, SQL Server databases and SMB/shared-file services through migration, cutover and validation.',
      'Administered Windows Server on EC2 over RDP; automated configuration, deployment checks and validation with PowerShell.',
      'Validated app-to-database connectivity against RDS Custom for Microsoft SQL Server.',
    ],
  },
  {
    title: 'Disaster Recovery & Recovery Connectivity',
    accent: '#F43F5E',
    kind: 'Production',
    problem: 'Prove the platform can be recovered within a 3-hour RTO and 30-minute RPO.',
    flow: ['Primary VPC', 'VPC peering + routes', 'Recovery VPC', 'Replicated data'],
    stack: ['VPC peering', 'Route tables', 'EFS Replication', 'SnapMirror', 'CloudWatch'],
    work: [
      'Configured VPC peering and route tables between primary and recovery environments.',
      'Kept file-service data replicated with EFS Replication and FSx for ONTAP SnapMirror.',
      'Validated recovery scenarios against the RTO/RPO targets.',
    ],
  },
  {
    title: 'Infrastructure as Code & CI/CD',
    accent: '#8B5CF6',
    kind: 'Production',
    problem: 'Make infrastructure repeatable and every change validated before it ships.',
    flow: ['Git push', 'GitLab CI / GitHub Actions', 'Scan + validate', 'Terraform / Pulumi apply'],
    stack: ['Terraform', 'Pulumi', 'GitLab CI/CD', 'GitHub Actions', 'DynamoDB locking', 'IAM roles'],
    work: [
      'Reusable Terraform/Pulumi modules with remote state and DynamoDB-based state locking.',
      'Pipelines for build, deployment and infrastructure validation, with automated infrastructure and security scanning.',
      'Cross-account access through IAM role assumption with scoped permissions.',
    ],
  },
  {
    title: 'Kubernetes & GitOps on EKS',
    accent: '#06B6D4',
    kind: 'Production',
    problem: 'Deliver containerized workloads on Kubernetes with Git as the source of truth and nodes that scale on demand.',
    flow: ['Git repo', 'Argo CD', 'Amazon EKS', 'Karpenter nodes'],
    stack: ['Amazon EKS', 'Argo CD', 'Karpenter', 'Docker', 'Container Insights'],
    repo: 'https://github.com/lerthy/argocd-demo-app',
    work: [
      'Worked with workloads on EKS, GitOps-based deployment with Argo CD and node provisioning/scaling with Karpenter.',
    ],
  },
  {
    title: 'Multi-Region Team Dashboard on AWS',
    accent: '#3B82F6',
    kind: 'Lab / learning',
    problem: 'Final DevOps apprenticeship project: ship a full-stack app on AWS with IaC, pipelines, monitoring and multi-region recovery.',
    flow: ['Terraform', 'CodePipeline / CodeBuild', 'ECS + RDS + ElastiCache', 'CloudFront / ALB'],
    stack: ['Terraform', 'ECS', 'RDS', 'ElastiCache', 'CloudFront', 'ALB', 'CodeBuild', 'Grafana', 'Uptime Kuma'],
    work: [
      'React + Node.js/Express (Prisma, PostgreSQL, Redis) application deployed with Terraform on AWS.',
      'CI/CD with AWS CodeBuild and CodePipeline; Grafana, Uptime Kuma and CloudWatch for monitoring.',
      'Multi-region setup for disaster recovery, with runbook, cost analysis and Well-Architected review in the repo.',
    ],
    repo: 'https://github.com/lerthy/TeamDashboard',
  },
  {
    title: 'ECS Pipeline with Security Scanning',
    accent: '#EC4899',
    kind: 'Lab / learning',
    problem: 'Deploy containers on ECS through a pipeline that scans before it ships.',
    flow: ['Commit', 'CodeBuild security scan', 'CodeBuild Terraform', 'ECS'],
    stack: ['Terraform', 'ECS', 'CodeBuild', 'buildspec'],
    work: ['Terraform infrastructure plus separate buildspecs for security scanning and infrastructure deployment.'],
    repo: 'https://github.com/lerthy/ECSProject',
  },
  {
    title: 'Secure RDS Behind a Bastion',
    accent: '#EAB308',
    kind: 'Lab / learning',
    problem: 'Run a PostgreSQL database in private subnets with controlled access.',
    flow: ['Your IP (SSH)', 'Bastion (public subnet)', 'RDS PostgreSQL (private subnet)', 'NAT (outbound)'],
    stack: ['Terraform modules', 'VPC', 'Security groups', 'RDS', 'NAT Gateway'],
    work: ['Modular Terraform for a VPC with public/private subnets, SSH restricted to one IP, and database reachable only via the bastion.'],
    repo: 'https://github.com/lerthy/ProjectAWS_Group1_terraform',
  },
  {
    title: 'Observability & Monitoring',
    accent: '#10B981',
    kind: 'Production',
    problem: 'Detect failures early and troubleshoot with evidence.',
    flow: ['App + infra', 'CloudWatch metrics/logs', 'Alarms', 'Grafana / Uptime Kuma'],
    stack: ['CloudWatch', 'Grafana', 'Uptime Kuma', 'Container Insights'],
    repo: 'https://github.com/lerthy/TeamDashboard',
    work: [
      'CloudWatch metrics, alarms and logs to monitor application and infrastructure health during migration and production troubleshooting.',
      'Grafana and Uptime Kuma dashboards on personal projects (TeamDashboardWeb).',
    ],
  },
]

export const stackGroups: { title: string; items: string[] }[] = [
  { title: 'AWS', items: ['EC2', 'RDS Custom', 'S3', 'EFS', 'FSx for ONTAP', 'CloudWatch', 'WAF', 'IAM'] },
  { title: 'IaC & Automation', items: ['Terraform', 'Pulumi', 'Reusable modules', 'Remote state', 'PowerShell'] },
  { title: 'CI/CD', items: ['GitLab CI/CD', 'GitHub Actions', 'Infrastructure scanning'] },
  { title: 'Kubernetes & Containers', items: ['Docker', 'Amazon EKS', 'Argo CD', 'Karpenter'] },
  { title: 'Observability', items: ['CloudWatch', 'Grafana', 'Uptime Kuma', 'Container Insights'] },
  { title: 'Networking & DR', items: ['VPC', 'VPC peering', 'Route tables', 'DNS', 'Security groups', 'RTO/RPO planning'] },
]

export const recognition = [
  { title: 'Amazon University Engagement Program', detail: '2025 cohort — 2nd place & Best Technical Award' },
  { title: 'AWS Cloud Clubs Infrastructure Camp', detail: 'EC2, Lambda, S3, IAM, security, networking, IaC' },
  { title: 'Peer Educators Network', detail: 'Web & ICT training: HTML, CSS, JavaScript, PHP, MySQL' },
]
