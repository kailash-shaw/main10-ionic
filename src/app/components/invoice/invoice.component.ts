import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { PDFGenerator } from '@ionic-native/pdf-generator/ngx';
import { Router, ActivatedRoute } from '@angular/router';
@Component( {
  selector: 'app-invoice',
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.scss'],
} )
export class InvoiceComponent implements OnInit {
  public appPages=[
    { title: 'About us', url: '/cms/about-us/About us', icon: 'assets/Images/about-icon.png' },
    { title: 'contact us', url: '/cms/contact-us/Contact Us', icon: 'assets/Images/about-icon.png' },
    { title: 'Terms & Conditions', url: '/cms/terms-n-conditions/Terms & Conditions', icon: 'assets/Images/about-icon.png' },
    { title: 'Privacy Policy', url: '/cms/privacy-policy/Privacy Policy', icon: 'assets/Images/about-icon.png' },
    {
      title: 'Refund & Cancellation Policy', url: '/cms/refund-cancellation-policy/Refund & Cancellation Policy',
      icon: 'assets/Images/about-icon.png'
    },
    {
      title: 'Shipping & Delivery Policy', url: '/cms/shipping-delivery-policy/Shipping & Delivery Policy',
      icon: 'assets/Images/about-icon.png'
    },
  ];
  @Input() order;
  content: string;
  constructor( private modalController: ModalController, private pdfGenerator: PDFGenerator, private route: Router, ) {
  }
  closeModal() {
    this.modalController.dismiss();
    this.route.navigate( ['/thank-you-second'] );
  }
  downloadInvoice() {
    this.content=document.getElementById( 'PrintInvoice' ).innerHTML;
    const options={
      documentSize: 'A4',
      type: 'share',
      // landscape: 'portrait',
      fileName: 'Order-Invoice.pdf'
    };
    this.pdfGenerator.fromData( this.content, options )
      .then( ( base64 ) => {
        console.log( 'OK', base64 );
      } ).catch( ( error ) => {
        console.log( 'error', error );
      } );

  }
  ngOnInit() {
    console.log( 'Invoice Page2', this.order );
  }
}
