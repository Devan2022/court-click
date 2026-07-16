import type { ThemeConfig } from "antd";

/**
 * Central place for design tokens pulled from the Figma file.
 * Every Ant Design component picks these up automatically via
 * ConfigProvider, so screens shouldn't hardcode brand colors.
 */
export const theme: ThemeConfig = {
  token: {
    colorPrimary: "#3F1730", // deep plum used on "Assign" / "Apply" buttons
    colorSuccess: "#3C9F5B", // "order placed" pill
    colorWarning: "#D6A419", // "payment completed" pill
    colorError: "#D64545", // "cancelled" pill
    borderRadius: 8,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  components: {
    Button: {
      controlHeight: 40,
      fontWeight: 500,
    },
    Input: {
      controlHeight: 40,
    },
    Select: {
      controlHeight: 44,
    },
    Table: {
      headerBg: "#EDEDED",
      headerColor: "#595959",
      borderColor: "#F0F0F0",
      cellPaddingBlock: 16,
    },
    Card: {
      borderRadiusLG: 12,
    },
  },
};
