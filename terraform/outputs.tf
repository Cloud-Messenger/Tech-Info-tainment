output "vpc_id"          { value = aws_vpc.main.id }
output "eks_cluster"     { value = aws_eks_cluster.main.name }
output "eks_endpoint"    { value = aws_eks_cluster.main.endpoint }
output "rds_endpoint"    { value = aws_db_instance.mysql.endpoint }
output "kubeconfig_cmd"  { value = "aws eks update-kubeconfig --name ${aws_eks_cluster.main.name} --region ${var.aws_region}" }
