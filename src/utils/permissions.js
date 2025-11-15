export const PERMISSIONS = {
  MENU: {
    DASHBOARD: ["Manager"],
    PRODUCTS: ["Manager", "Store Keeper"],
  },
  ACTIONS: {
    ADD_PRODUCT: ["Manager", "Store Keeper"],
    EDIT_PRODUCT: ["Manager", "Store Keeper"],
  }
};

export function can(role, allowedRoles) {
  return allowedRoles.includes(role);
}
