module "networking_db" {
  source = "./modules/database"

  db_name = "private_connectivity_metadata"
}

module "dns_cache" {
  source = "./modules/redis"

  cluster_mode = false
}

module "flow_monitoring" {
  source = "./modules/monitoring"

  retention_days = 180
}

resource "kubernetes_namespace" "connectivity" {
  metadata {
    name = "enterprise-connectivity"
    labels = {
      "network.privacy/enforced" = "true"
    }
  }
}

resource "kubernetes_config_map" "dns_config" {
  metadata {
    name      = "internal-dns-config"
    namespace = kubernetes_namespace.connectivity.metadata[0].name
  }

  data = {
    "zone.internal.enterprise.com" = jsonencode({
      resolver = "10.0.0.2"
      ttl      = 300
    })
  }
}
