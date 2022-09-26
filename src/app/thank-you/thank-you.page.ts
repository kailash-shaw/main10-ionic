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
  /* To copy any Text */
  copyText( val: string ) {
    const selBox=document.createElement( 'textarea' );
    selBox.style.position='fixed';
    selBox.style.left='0';
    selBox.style.top='0';
    selBox.style.opacity='0';
    selBox.value=val;
    document.body.appendChild( selBox );
    selBox.focus();
    selBox.select();
    document.execCommand( 'copy' );
    document.body.removeChild( selBox );
  }
}
