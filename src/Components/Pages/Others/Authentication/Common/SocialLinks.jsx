import { Fragment } from "react";
import { Btn, H6, P } from "../../../../../AbstractElements";
import {CreateAccount, DontHaveAccount, FacebookLink, LinkedIn, SignInWith, TwitterLink,  } from "../../../../../Constant";
import { Facebook, Linkedin, Twitter } from "react-feather";
import { Link } from "react-router-dom";

export default function SocialLinks({logtext,btntext}) {
  return (
    <Fragment>
        <H6 className="text-muted mt-4 or">{SignInWith}</H6>
        <div className="social mt-4">
          <div className="btn-showcase">
            <Btn color='light' href="https://www.linkedin.com/login" target="_blank"><Linkedin className="txt-linkedin"/> {LinkedIn} </Btn>
            <Btn color='light' href="https://twitter.com/login?lang=en" target="_blank"><Twitter className="txt-twitter"/> {TwitterLink}</Btn>
            <Btn color='light' href="https://www.facebook.com/" target="_blank"><Facebook className="txt-fb"/>{FacebookLink}</Btn>
          </div>
        </div>
        <P className="mt-4 mb-0 text-center">
          {logtext ? logtext : DontHaveAccount}
          {!logtext && !btntext ? (
            <Link className="ms-2" to={``}>{CreateAccount}</Link>
          ) : (
            <Link to={`${process.env.PUBLIC_URL}/auth/login`} className='ms-2'>{btntext}</Link>
          )}
        </P>
    </Fragment>
  )
}
