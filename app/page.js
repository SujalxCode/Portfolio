import Image from "next/image";

export default function Home() {
  return (
   <>
   <header>
        <nav>
            <div className="left">Sujal</div>
            <div className="right">
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/">About</a></li>
                    <li><a href="/">Services</a></li>
                    <li><a href="/">Projects</a></li>
                    <li><a href="/">Contact</a></li>
                </ul>
            </div>
        </nav>
    </header>

    <main>
        <section className="firstsection">
            <div className="leftside">
                <div>Hi, My name is <span className="purple">Sujal</span></div>
                <div>and I am a passionate</div>
                <span id="element"></span>
                <div className="buttons">
                    <button className="btn">Download Resume</button>
                    <button className="btn">Visit Github</button>

                </div>
            </div>
            <div className="rightside">
                <img src="/bg.png" alt=""/>
            </div>
        </section>
        <hr/>
        <section className="secondsection">
            <span className="text-gray">What I have done so far</span>
            <h1>Internship and Training Experiences</h1>

            <div className="box">
                <div className="vertical">
                    <img className="img-top" src="/python.png" alt=""/>
                    <div className="vertical-title">
                        Python Industrial Training (Aug-Sep 2022)
                    </div>
                    <div className="vertical-desc">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus impedit blanditiis ullam
                        voluptatum iure aspernatur repellendus dolores perspiciatis consequuntur eum?
                    </div>
                </div>
                <div className="vertical">
                    
                    <div className="vertical-title">
                        Python Industrial Training (Aug-Sep 2022)
                    </div>
                    <div className="vertical-desc">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus impedit blanditiis ullam
                        voluptatum iure aspernatur repellendus dolores perspiciatis consequuntur eum?
                    </div>
                </div>
                <div className="vertical">
                    <img className="img-top" src="/bgg.png" alt=""/>
                    <div className="vertical-title">
                        Python Industrial Training (Aug-Sep 2022)
                    </div>
                    <div className="vertical-desc">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus impedit blanditiis ullam
                        voluptatum iure aspernatur repellendus dolores perspiciatis consequuntur eum?
                    </div>
                </div>
                <div className="vertical">
                    <img className="img-top" src="/bg.png" alt=""/>
                    <div className="vertical-title">
                        Python Industrial Training (Aug-Sep 2022)
                    </div>
                    <div className="vertical-desc">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus impedit blanditiis ullam
                        voluptatum iure aspernatur repellendus dolores perspiciatis consequuntur eum?
                    </div>
                </div>
            </div>

        </section>
    </main>


    <footer>
        <div className="footer">
            <div className="footer-first">
                <h3>Sujal Developer Portfolio</h3>
            </div>
            <div className="footer-second">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Services</li>
                    <li>Contact</li>
                </ul>
            </div>
            <div className="footer-third">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Services</li>
                    <li>Contact</li>
                </ul>
            </div>
            <div className="footer-fourth">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Services</li>
                    <li>Contact</li>
                </ul>
            </div>
        </div>
        <div className="footer-rights">
            Copyright &#169; sujalsportfolio.com | All rights reserved
        </div>
    </footer>
   </>
  );
}
