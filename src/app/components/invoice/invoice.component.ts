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
