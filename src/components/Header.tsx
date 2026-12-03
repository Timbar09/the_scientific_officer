import { useLanguage } from "../context/useLanguage";
import { useMediaQuery } from "../hooks/useMediaQuery";

import Nav from "./Nav";
import Icon from "./Icon";
import Button from "./Button";
import Tooltip from "./Tooltip";
import Container from "./Container";
import LanguageSelector from "./LanguageSelector";

import { useTheme } from "../context/useTheme";

const Header = () => {
  const isTablet: boolean = useMediaQuery({ breakpoint: "md" });
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const translationKey = "navigation.contribute";
  const text = t(translationKey);
  const translatedText = text === translationKey ? "Contribute" : text;
  const themeIconProps = {
    name: theme === "light" ? "light_mode" : "dark_mode",
    position: theme === "light" ? "right" : ("left" as "left" | "right"),
    filled: true,
  };

  return (
    <header className="header p-block-3" role="banner">
      <Container className="flex ai-center jc-between p-inline-@md-3" size="lg">
        <Logo />

        <Nav type="list" />

        <div className="flex ai-center gap-1">
          {isTablet && (
            <Button icon={{ name: "heart_plus" }}>{translatedText}</Button>
          )}

          <Button
            variant="secondary"
            className="header__themeToggle p-inline-end-0"
            icon={themeIconProps}
            onClick={toggleTheme}
          >
            <Icon
              className="inactive__icon"
              name={theme === "light" ? "dark_mode" : "light_mode"}
            />

            <Tooltip>
              Switch to {theme === "light" ? "dark" : "light"} mode
            </Tooltip>
          </Button>

          <LanguageSelector />

          <Nav type="menu" />
        </div>
      </Container>
    </header>
  );
};

const Logo = () => {
  return (
    <div
      className="header__logo p-block-1 p-block-@md-0 p-inline-3 p-inline-@md-1 fw-bold clr-primary-900"
      role="logo"
    >
      The Scientific Officer
      <Tooltip isLink>This just the logo, fam!</Tooltip>
    </div>
  );
};

export default Header;
