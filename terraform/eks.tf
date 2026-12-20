resource "aws_eks_cluster" "main" {
  name     = var.project
  version  = var.eks_version
  role_arn = aws_iam_role.eks_cluster.arn
  vpc_config {
    subnet_ids              = concat(aws_subnet.private[*].id, aws_subnet.public[*].id)
    endpoint_public_access  = true   # restrict with public_access_cidrs in prod
    endpoint_private_access = true
  }
  depends_on = [aws_iam_role_policy_attachment.eks_cluster_policy]
}
resource "aws_eks_node_group" "main" {
  cluster_name    = aws_eks_cluster.main.name
  node_group_name = "${var.project}-nodes"
  node_role_arn   = aws_iam_role.eks_nodes.arn
  subnet_ids      = aws_subnet.private[*].id   # nodes only in private tier
  instance_types  = [var.node_instance_type]
  scaling_config {
    desired_size = var.node_desired
    min_size     = 1
    max_size     = 4
  }
  depends_on = [aws_iam_role_policy_attachment.node_policies]
}
