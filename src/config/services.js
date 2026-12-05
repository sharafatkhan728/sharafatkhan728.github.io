// SERVICES FILE: contact form, analytics aur share image ki settings.
export const services = {
  // Web3Forms access key (web3forms.com par email se free milti hai, ye key public hoti hai).
  // Khaali ("") = contact form live site par nahi dikhega, sirf email/social links.
  formKey: "",

  // Analytics: provider "goatcounter" ya "cloudflare" ya "none".
  analytics: {
    provider: "none",
    goatCounterCode: "", // goatcounter.com par site banate waqt jo naam chuna (jaise "sharafat" -> sharafat.goatcounter.com)
    cloudflareToken: "",
  },

  // Share preview image (public/og.png, size 1200x630)
  ogImage: "/og.png",
};