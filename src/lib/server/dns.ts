import dns from "node:dns";
import dnsPromises from "node:dns/promises";
import net from "node:net";

const GOOGLE_DNS = ["8.8.8.8", "8.8.4.4"];
let configured = false;

function parseDnsServers(value: string | undefined): string[] {
  if (!value) return [];
  return [...new Set(value.split(",").map((s) => s.trim()).filter((s) => net.isIP(s) > 0))];
}

export function configureServerDns(): string[] {
  if (configured) return dns.getServers();
  configured = true;

  const setting = (process.env.DNS_SERVERS || "").trim();
  const custom = parseDnsServers(setting);
  const servers =
    setting.toLowerCase() === "system"
      ? []
      : custom.length > 0
        ? custom
        : process.env.NODE_ENV === "production"
          ? []
          : GOOGLE_DNS;

  if (servers.length > 0) {
    dns.setServers(servers);
    dnsPromises.setServers(servers);
    console.log(`[wedplan-client] Using DNS servers: ${servers.join(", ")}`);
  }
  return dns.getServers();
}
