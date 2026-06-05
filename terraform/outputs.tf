output "ec2_public_ip" {
  description = "Public IP of the EC2 instance"
  value       = aws_eip.ec2.public_ip
}

output "ec2_instance_id" {
  description = "EC2 instance ID"
  value       = aws_instance.api.id
}

output "vpc_id" {
  description = "VPC ID"
  value       = aws_vpc.main.id
}
output "rds_endpoint" {
  description = "RDS database endpoint — use this in your Flask app"
  value       = aws_db_instance.postgres.endpoint
}

output "rds_db_name" {
  description = "Database name"
  value       = aws_db_instance.postgres.db_name
}
output "s3_website_url" {
  description = "S3 static website URL"
  value       = aws_s3_bucket_website_configuration.frontend.website_endpoint
}

output "s3_bucket_name" {
  description = "S3 bucket name"
  value       = aws_s3_bucket.frontend.bucket
}
output "alb_dns_name" {
  description = "ALB DNS name — use this as your API URL"
  value       = aws_lb.main.dns_name
}