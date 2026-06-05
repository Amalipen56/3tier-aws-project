cat > ~/3tier-aws-project/README.md << 'EOF'
# 3-Tier AWS Web Application

A production-grade 3-tier web application deployed on AWS, fully provisioned with Terraform and automatically deployed via GitHub Actions CI/CD.

## Architecture

- **Tier 1 — Frontend**: React app hosted on AWS S3 with static website hosting
- **Tier 2 — API**: Python Flask REST API running on EC2 behind an Application Load Balancer
- **Tier 3 — Database**: PostgreSQL on Amazon RDS in a private subnet

## Infrastructure (Terraform)

| Resource | Purpose |
|---|---|
| Custom VPC | Isolated network with public and private subnets |
| Application Load Balancer | Distributes traffic to EC2, health checks |
| EC2 (t3.micro) | Hosts the Flask API |
| RDS PostgreSQL | Database in private subnet — no public access |
| S3 Bucket | Hosts compiled React frontend |
| IAM Role | EC2 permissions — least privilege |
| Security Groups | Least-privilege traffic rules between tiers |

## CI/CD Pipeline (GitHub Actions)

| Trigger | Action |
|---|---|
| Pull request to main | `terraform validate` + `terraform plan` |
| Push to main | Build React → deploy to S3 → health check |

## Tech Stack

Terraform · AWS · React · Python Flask · PostgreSQL · Docker · GitHub Actions

## Live URLs

- Frontend: http://threetier-frontend-8959efd3.s3-website-us-east-1.amazonaws.com
- API health: http://44.207.14.87:5000/health

## Built by

Amali Emmanuel — amaliemmanuel40@gmail.com
EOF