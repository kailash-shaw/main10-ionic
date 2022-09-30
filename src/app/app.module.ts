import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { HttpClientModule } from '@angular/common/http';
import { Network } from '@ionic-native/network/ngx';


import { Camera, CameraOptions } from '@ionic-native/camera/ngx';
import { Crop } from '@ionic-native/crop/ngx';

import { File } from '@ionic-native/file/ngx';
import { WebView } from '@ionic-native/ionic-webview/ngx';
import { FilePath } from '@ionic-native/file-path/ngx';

// Import storage module
import { NativeStorage } from '@ionic-native/native-storage/ngx';
import { SharedModule } from './shared/shared.module';

import { PDFGenerator } from '@ionic-native/pdf-generator/ngx';
import { InvoiceComponent } from './components/invoice/invoice.component';

@NgModule( {
  declarations: [AppComponent, InvoiceComponent],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule,
    // IonicStorageModule.forRoot(),
    SharedModule,
    HttpClientModule
  ],
  providers: [
    PDFGenerator,
    StatusBar,
    SplashScreen,
    Camera,
    Crop,
    File,
    WebView,
    FilePath,
    Network,
    NativeStorage,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent],
} )
export class AppModule { }
