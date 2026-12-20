resource "aws_db_subnet_group" "data" {
  name       = "${var.project}-data"
  subnet_ids = aws_subnet.data[*].id
}
resource "aws_security_group" "rds" {
  name   = "${var.project}-rds-sg"
  vpc_id = aws_vpc.main.id
  ingress {
    description = "MySQL only from EKS private subnets"
    from_port = 3306, to_port = 3306, protocol = "tcp"
    cidr_blocks = aws_subnet.private[*].cidr_block
  }
  egress { from_port = 0, to_port = 0, protocol = "-1", cidr_blocks = ["0.0.0.0/0"] }
}
resource "aws_db_instance" "mysql" {
  identifier             = "${var.project}-mysql"
  engine                 = "mysql"
  engine_version         = "8.0"
  instance_class         = var.db_instance_class
  allocated_storage      = 20
  db_name                = var.db_name
  username               = var.db_username
  password               = var.db_password
  db_subnet_group_name   = aws_db_subnet_group.data.name
  vpc_security_group_ids = [aws_security_group.rds.id]
  publicly_accessible    = false
  multi_az               = false  # set true for production HA
  backup_retention_period = 7
  skip_final_snapshot    = true   # set false in real production
}
# Optional cache tier (enable_elasticache = true)
resource "aws_elasticache_subnet_group" "data" {
  count      = var.enable_elasticache ? 1 : 0
  name       = "${var.project}-cache"
  subnet_ids = aws_subnet.data[*].id
}
resource "aws_elasticache_cluster" "redis" {
  count                = var.enable_elasticache ? 1 : 0
  cluster_id           = "${var.project}-redis"
  engine               = "redis"
  node_type            = "cache.t3.micro"
  num_cache_nodes      = 1
  subnet_group_name    = aws_elasticache_subnet_group.data[0].name
}
