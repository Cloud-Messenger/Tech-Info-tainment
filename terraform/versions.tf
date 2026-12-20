terraform {
  required_version = ">= 1.6.0"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
  # Remote state (recommended): uncomment after creating the bucket + lock table.
  # backend "s3" {
  #   bucket         = "REPLACE_ME_TF_STATE_BUCKET"
  #   key            = "tech-info-tainment/terraform.tfstate"
  #   region         = "ap-south-1"
  #   dynamodb_table = "terraform-locks"
  #   encrypt        = true
  # }
}
provider "aws" { region = var.aws_region }
