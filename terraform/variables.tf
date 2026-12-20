variable "aws_region"   { type = string, default = "ap-south-1" }
variable "project"      { type = string, default = "tech-info-tainment" }
variable "environment"  { type = string, default = "prod" }
variable "vpc_cidr"     { type = string, default = "10.0.0.0/16" }
variable "azs"          { type = list(string), default = ["ap-south-1a", "ap-south-1b"] }
variable "eks_version"  { type = string, default = "1.30" }
variable "node_instance_type" { type = string, default = "t3.medium" }
variable "node_desired" { type = number, default = 2 }
variable "db_instance_class" { type = string, default = "db.t3.micro" }
variable "db_name"      { type = string, default = "techinfotainment" }
variable "db_username"  { type = string, default = "appuser" }
variable "db_password"  { type = string, sensitive = true } # set in terraform.tfvars (gitignored)
variable "enable_elasticache" { type = bool, default = false }
variable "admin_cidr"   { type = string, default = "0.0.0.0/0" } # TODO: your IP/32
