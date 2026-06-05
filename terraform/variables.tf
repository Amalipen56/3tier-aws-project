variable "aws_region" {
  description = "AWS region to deploy into"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name prefix for all resources"
  type        = string
 default     = "threetier"
}

variable "db_password" {
  description = "RDS database password"
  type        = string
  sensitive   = true
}