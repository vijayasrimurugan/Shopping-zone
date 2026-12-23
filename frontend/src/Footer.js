import "./Footer.css";
import { FiClock, FiPhone, FiMail } from "react-icons/fi";
function Footer() {
return (
<footer className="footer">
<div className="footer-box">
<h4>CUSTOMER CARE</h4>

<p><span><FiClock/> STORE HOURS</span><br/>6AM to 11PM, Mon-Sat</p>
<p><span><FiPhone/> CALL US</span><br/>6383603124</p>
<p><span><FiMail/> EMAIL US</span><br/>vsri15896@gmail.com</p>
</div>
<div className="footer-box">
<h4>HELP & INFORMATION</h4>
<p>Terms & Conditions</p><p>Privacy Policy</p><p>Frequently Asked Questions</p><p>Support</p><p>Contact us</p>
</div>
<div className="footer-box">
<h4>STAY CONNECTED</h4>
<p>Follow us on social media and stay up to date.</p>
<p>Instagram | Facebook | Youtube</p> 
<h3>Managed by</h3>
<p>Vijayasri murugan</p>
</div>
</footer>
);
}
export default Footer;