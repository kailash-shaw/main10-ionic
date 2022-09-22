import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component( {
  selector: 'app-login-agent',
  templateUrl: './login-agent.page.html',
  styleUrls: ['./login-agent.page.scss'],
} )
export class LoginAgentPage implements OnInit {
  mobile: any;
  constructor(
    private router: Router,
    public route: ActivatedRoute,
  ) { }

  ngOnInit() {
    //
  }

  /***:- update array -:***/
  async updateOpt( e ) {

    this.mobile=e.target.value;

    console.log( this.mobile );
  }

  async onSubmit() {
    console.log( 'submit value', this.mobile, );

    if ( !this.mobile ) {
      alert( 'Please enter the mobile number.' );
      return;
    }
    return this.router.navigate( [`/profile/${this.mobile}`] );

  }
}
