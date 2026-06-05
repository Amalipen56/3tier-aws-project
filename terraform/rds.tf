# Subnet group — tells RDS which subnets it can live in
# RDS requires at least two subnets in different availability zones
resource "aws_db_subnet_group" "main" {
  name       = "${var.project_name}-db-subnet-group"
  subnet_ids = [aws_subnet.private.id, aws_subnet.private_b.id]

  tags = {
    Name = "${var.project_name}-db-subnet-group"
  }
}

# The RDS PostgreSQL database instance
resource "aws_db_instance" "postgres" {
  identifier        = "${var.project_name}-postgres"
  engine            = "postgres"
  engine_version    = "15"
  instance_class    = "db.t3.micro"  # free tier eligible
  allocated_storage = 20
  storage_type      = "gp2"

  # Database credentials
  db_name  = "threetierdb"
  username = "dbadmin"
  password = var.db_password

  # Networking — place in private subnets, attach security group
  db_subnet_group_name   = aws_db_subnet_group.main.name
  vpc_security_group_ids = [aws_security_group.rds.id]

  # No public access — only EC2 can reach this database
  publicly_accessible = false

  # Backups — keeps 7 days of automatic backups
  backup_retention_period = 0
  backup_window           = "03:00-04:00"
  maintenance_window      = "Mon:04:00-Mon:05:00"

  # Prevents accidental deletion when you run terraform destroy
  deletion_protection = false

  # Skips final snapshot on destroy — fine for dev, change to true for production
  skip_final_snapshot = true

  tags = {
    Name = "${var.project_name}-postgres"
  }
}