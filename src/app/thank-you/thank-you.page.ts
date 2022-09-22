import { Component, OnInit } from '@angular/core';

@Component( {
  selector: 'app-thank-you',
  templateUrl: './thank-you.page.html',
  styleUrls: ['./thank-you.page.scss'],
} )
export class ThankYouPage implements OnInit {

  serviceCode: any='';
  constructor() { }

  ngOnInit() {
    this.serviceCode=localStorage.getItem( 'service_code' );
  }

}
