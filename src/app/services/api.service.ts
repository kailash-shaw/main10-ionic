import { Injectable } from '@angular/core';

import {
  HttpClient,
  HttpHeaders,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { LoadingController } from '@ionic/angular';
import { environment } from '../../environments/environment';

const httpOptions={
  headers: new HttpHeaders().set(
    'Content-Type',
    'application/x-www-form-urlencoded'
  )
};



@Injectable( {
  providedIn: 'root'
} )
export class ApiService {
  // https://pinpoint21.com/vendorapp/mobilecheck.php
  // private BASE_URL = 'http://loto-toto/api/';
  private BASE_URL=environment.url;

  constructor(
    private http: HttpClient,
    public loadingCtrl: LoadingController
  ) { }
  /***:- post api data -:***/
  async postApiData( apiurl, data, loader=false ) {
    const loading=await this.loadingCtrl.create();

    if ( loader===true ) {
      await loading.present();
    }

    return new Promise( ( resolve, reject ) => {
      this.http
        .post<any>( this.BASE_URL+apiurl, this.formatData( data ), httpOptions )
        .subscribe(
          async res => {
            resolve( res );
            if ( loader===true ) {
              await loading.dismiss();
            }
          },
          async err => {
            reject( err );
            if ( loader===true ) {
              await loading.dismiss();
            }
          }
        );
    } );
  }


  /***:- post api data -:***/
  async authApiPostData( apiurl, data, loader=false ) {

    const loading=await this.loadingCtrl.create();

    if ( loader===true ) {
      await loading.present();
    }
    const token=localStorage.getItem( 'token' );
    const authHttpOptions={
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer '+token
      ).set(
        'Content-Type',
        'application/x-www-form-urlencoded'
      )
    };

    return new Promise( ( resolve, reject ) => {
      this.http
        .post<any>( this.BASE_URL+apiurl, this.formatData( data ), authHttpOptions )
        .subscribe(
          async res => {
            resolve( res );
            if ( loader===true ) {
              await loading.dismiss();
            }
          },
          async err => {
            reject( err );
            if ( loader===true ) {
              await loading.dismiss();
            }
          }
        );
    } );
  }
  /***:- post api data -:***/
  async authApiPostFile( apiurl, data, loader=false ) {

    const loading=await this.loadingCtrl.create();

    if ( loader===true ) {
      await loading.present();
    }
    const token=localStorage.getItem( 'token' );
    const authHttpOptions={
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer '+token
      )
    };

    return new Promise( ( resolve, reject ) => {
      this.http
        .post<any>( this.BASE_URL+apiurl, data, authHttpOptions )
        .subscribe(
          async res => {
            resolve( res );
            if ( loader===true ) {
              await loading.dismiss();
            }
          },
          async err => {
            reject( err );
            if ( loader===true ) {
              await loading.dismiss();
            }
          }
        );
    } );
  }


  /***:- post api data -:***/
  async authApiGetData( apiUrl: string, loader=false ) {
    const loading=await this.loadingCtrl.create();

    if ( loader===true ) {
      await loading.present();
    }

    const token=localStorage.getItem( 'token' );
    const getAuthHttpOptions={
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer '+token
      ).set(
        'Content-Type',
        'application/x-www-form-urlencoded'
      )
    };

    return new Promise( ( resolve, reject ) => {
      this.http.get<any>( this.BASE_URL+apiUrl, getAuthHttpOptions ).subscribe(
        async res => {
          resolve( res );
          if ( loader===true ) {
            await loading.dismiss();
          }
        },
        async err => {
          reject( err );
          if ( loader===true ) {
            await loading.dismiss();
          }
        }
      );
    } );
  }
  /***:- post api data -:***/
  async getApiData( apiUrl: string, loader=false ) {
    const loading=await this.loadingCtrl.create();

    if ( loader===true ) {
      await loading.present();
    }

    return new Promise( ( resolve, reject ) => {
      this.http.get<any>( this.BASE_URL+apiUrl, httpOptions ).subscribe(
        async res => {
          resolve( res );
          if ( loader===true ) {
            await loading.dismiss();
          }
        },
        async err => {
          reject( err );
          if ( loader===true ) {
            await loading.dismiss();
          }
        }
      );
    } );
  }

  /***:- post api data -:***/
  async razarPay( RazorpayCheckout, paymentAmount ) {

    return new Promise<any>( async ( resolve, reject ) => {

      const options={
        description: 'Credits towards main10 registrations',
        image: 'https://i.imgur.com/3g7nmJC.png',
        currency: 'INR', // your 3 letter currency code
        key: environment.razorKeyId, // your Key Id from Razorpay dashboard
        amount: paymentAmount, // Payment amount in smallest denomiation e.g. cents for USD
        name: 'Main10',
        prefill: {
          email: 'thebengalengineering@gmail.com',
          contact: '9874829529',
          name: 'Souvik Sarkar'
        },
        theme: {
          color: '#f03568'
        },
        modal: {
          ondismiss() {
            alert( 'dismissed' );
          }
        }
      };

      const successCallback=function ( payment_id ) {
        // alert( 'payment_id: '+payment_id );
        resolve( { status: true, paymentId: payment_id } );
      };

      const cancelCallback=function ( error ) {
        alert( error.description+' (Error '+error.code+')' );
        reject( { status: false, message: 'Payment Failed' } );
      };

      // RazorpayCheckout.setKeyID( 'rzp_test_3pGo55JjOeL5aI' );
      await RazorpayCheckout.open( options, successCallback, cancelCallback );

    } );
  }
  getApiData1( apiUrl: string, loader=false ): Observable<any> {
    return this.http.get<any>( this.BASE_URL+apiUrl, httpOptions ).pipe(
      tap( heroes => console.log( 'fetched products' ) ),
      catchError( this.handleError( 'getProducts', [] ) )
    );
  }

  private handleError<T>( operation='operation', result?: T ) {
    return ( error: any ): Observable<T> => {
      // TODO: send the error to remote logging infrastructure
      console.error( error ); // log to console instead

      // Let the app keep running by returning an empty result.
      return of( result as T );
    };
  }

  private formatData( data ) {
    let returnData='';
    let count=0;
    // tslint:disable-next-line: forin
    for ( const i in data ) {
      if ( count===0 ) {
        returnData+=i+'='+data[i];
      } else {
        returnData+='&'+i+'='+data[i];
      }
      count=count+1;
    }
    return returnData;
  }



}
