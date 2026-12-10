import { Link } from "@kobalte/core/link";
import { DotIcon } from "lucide-solid";
import {
  FaBrandsGithub,
  FaBrandsLinkedin,
  FaBrandsStackOverflow,
  FaBrandsXing,
  FaBrandsXTwitter,
} from "solid-icons/fa";
import "./style.scss";

const FIRST_YEAR = 2023;
const currentYear = new Date().getFullYear();
const copyrightYears = currentYear > FIRST_YEAR ? `${FIRST_YEAR}–${currentYear}` : `${FIRST_YEAR}`;

export const Footer = () => (
  <footer>
    <div>
      <div>
        <a href="https://lindnerit.io/" target="_blank" rel="noopener">
          <img src="/images/lindnerit_white.svg" alt="Lindner IT Branding" height="50" width="124" />
        </a>
      </div>
    </div>
    <div>
      <nav class="footer-nav">
        <div>
          <Link href="https://lindnerit.io/legal-details" title="Legal details">
            Legal details
          </Link>
        </div>
        <div>
          <DotIcon size={16} />
        </div>
        <div>
          <Link href="/privacy/" title="Privacy policy">
            Privacy policy
          </Link>
        </div>
        <div>
          <DotIcon size={16} />
        </div>
        <div>
          {/* Handled by src/cookie-settings.ts, because the footer is rendered without hydration. */}
          <button type="button" class="footer-link-button" data-cookie-settings>
            Cookie settings
          </button>
        </div>
      </nav>
      <div class="copyright-notice">&copy; {copyrightYears} Robin Lindner. All rights reserved.</div>
    </div>
    <div class="social-media">
      <Link href="https://www.linkedin.com/in/deeprobin/" title="LinkedIn" target="_blank" rel="noopener noreferrer">
        <FaBrandsLinkedin size={24} />
      </Link>
      <Link href="https://www.xing.com/profile/Robin_Lindner10/" title="XING" target="_blank" rel="noopener noreferrer">
        <FaBrandsXing size={24} />
      </Link>
      <Link href="https://x.com/_DeepRobin" title="X (formerly Twitter)" target="_blank" rel="noopener noreferrer">
        <FaBrandsXTwitter size={24} />
      </Link>
      <Link href="https://github.com/deeprobin" title="GitHub" target="_blank" rel="noopener">
        <FaBrandsGithub size={24} />
      </Link>
      <Link
        href="https://stackoverflow.com/users/7600021/robin-lindner"
        title="Stack Overflow"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaBrandsStackOverflow size={24} />
      </Link>
    </div>
  </footer>
);
