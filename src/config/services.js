// SERVICES FILE: contact form, analytics aur share image ki settings.
export const services = {
  // Web3Forms access key (web3forms.com par email se free milti hai, ye key public hoti hai).
  // Khaali ("") = contact form live site par nahi dikhega, sirf email/social links.
  formKey: "d108040a-65b7-4867-81e9-2a395d556a07",

  // Analytics: provider "goatcounter" ya "cloudflare" ya "none".
  analytics: {
    provider: "goatcounter",
    goatCounterCode: "sharafat", // goatcounter.com par site banate waqt jo naam chuna (jaise "sharafat" -> sharafat.goatcounter.com)
    cloudflareToken: "",
  },

  // Share preview image (public/og.png, size 1200x630)
  ogImage: "/og.png",
};