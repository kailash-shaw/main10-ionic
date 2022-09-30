import {
  Component,
  OnInit,
  Renderer2,
  ChangeDetectorRef
} from '@angular/core';
import {
  ActionSheetController,
  Platform,
  ToastController,
  LoadingController,
  AlertController,
  ModalController
} from '@ionic/angular';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import {
  HttpClient
} from '@angular/common/http';
import { ImageViewerComponent } from '../shared/components/image-viewer/image-viewer.component';
import { Router, ActivatedRoute } from '@angular/router';
import {
  Camera,
  CameraOptions,
  PictureSourceType
} from '@ionic-native/camera/ngx';
import { NativeStorage } from '@ionic-native/native-storage/ngx';
import { Crop } from '@ionic-native/crop/ngx';


import { File, FileEntry } from '@ionic-native/file/ngx';
import { WebView } from '@ionic-native/ionic-webview/ngx';
// import { Storage } from '@ionic/storage';
import { FilePath } from '@ionic-native/file-path/ngx';

import { finalize } from 'rxjs/operators';

const STORAGE_KEY='kailash_shaw';

import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';


@Component( {
  selector: 'app-user-registration',
  templateUrl: './user-registration.page.html',
  styleUrls: ['./user-registration.page.scss'],
} )
export class UserRegistrationPage implements OnInit {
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
  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };

  slideOpts={
    initialSlide: 0,
    speed: 400
  };

  validateSubmitBtn=true;

  url: any='service';

  images=[];

  typeId: any;
  pageTitle: any;
  jobDetail: any;

  quest: any;
  fullData: any;

  postData=[];
  postImage=[];
  catIndex: any;


  arrLen: any;
  incrLen: any;
  incrImg: any=0;
  arrImg: any;

  userInfo: any;

  sync: any;

  service: any;

  constructor(
    private helperService: HelperService,
    private formBuilder: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private router: ActivatedRoute,
    private route: Router,
    // private data: MasterDataService,

    public alertCtrl: AlertController,
    private loadingCtrl: LoadingController,
    public modalController: ModalController,

    private api: ApiService,
    private renderer: Renderer2,

    private camera: Camera,
    private crop: Crop,

    private file: File,
    private http: HttpClient,
    private webview: WebView,
    private actionSheetController: ActionSheetController,
    private toastController: ToastController,
    private plt: Platform,
    private loadingController: LoadingController,
    private ref: ChangeDetectorRef,
    private filePath: FilePath,
    private storage: NativeStorage,
  ) { }

  validationsForm: FormGroup;
  validationMessages=this.helperService.validationMessage();

  async ngOnInit() {
    this.service=localStorage.getItem( 'service' );
    await this.load();
  }

  async load() {
    this.validationsForm=this.formBuilder.group( {
      first_name: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      last_name: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      email: new FormControl(
        '',
        Validators.compose( [
          Validators.required,
          Validators.pattern( '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$' )
        ] )
      ),
      landmark: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      details: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      address: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      phone: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 10 ),
          Validators.maxLength( 10 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      ),
      zip: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 6 ),
          Validators.maxLength( 6 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      )
    } );



    this.userInfo=( localStorage.getItem( 'userInfo' ) )? JSON.parse( localStorage.getItem( 'userInfo' ) ):[];
    this.fullData=[];
    // this.fullData=[{
    //   first_name: '',
    //   last_name: '',
    //   address: '',
    //   zip: '',
    //   phone: '',
    //   email: '',
    //   landmark: '',
    //   details: ''
    // }];

  }

  pathForImage( img ) {
    if ( img===null ) {
      return '';
    } else {
      const converted=this.webview.convertFileSrc( img );
      return converted;
    }
  }

  async presentToast( text ) {
    const toast=await this.toastController.create( {
      message: text,
      position: 'bottom',
      duration: 3000
    } );
    toast.present();
  }

  /***:- select images -:****/
  async selectImage() {
    const actionSheet=await this.actionSheetController.create( {
      header: 'Select Image source',
      buttons: [
        {
          text: 'Load from Library',
          handler: () => {
            this.takePicture( this.camera.PictureSourceType.PHOTOLIBRARY );
          }
        },
        {
          text: 'Use Camera',
          handler: () => {

            this.takePicture( this.camera.PictureSourceType.CAMERA );

          }
        },
        {
          text: 'Cancel',
          role: 'cancel'
        }
      ]
    } );
    await actionSheet.present();
  }

  takePicture( sourceType: PictureSourceType ) {
    // sourceType : this.camera.PictureSourceType.CAMERA,
    const options: CameraOptions={
      quality: 10,
      sourceType,
      saveToPhotoAlbum: false,
      correctOrientation: true
    };

    this.camera.getPicture( options ).then( imagePath => {

      this.crop.crop( imagePath, { quality: 100, targetWidth: -1, targetHeight: -1 } ).then( async ( newImage ) => {

        imagePath=await newImage;
        if ( this.plt.is( 'android' )&&sourceType===this.camera.PictureSourceType.PHOTOLIBRARY ) {
          this.filePath.resolveNativePath( imagePath ).then( filePath => {
            const correctPath=filePath.substr( 0, filePath.lastIndexOf( '/' )+1 );
            const currentName=imagePath.substring(
              imagePath.lastIndexOf( '/' )+1,
              imagePath.lastIndexOf( '?' )
            );
            const d=+new Date();
            const newFileName=d+'.jpg';
            this.copyFileToLocalDir(
              correctPath,
              currentName,
              newFileName
            );
          } );
        } else {
          imagePath=imagePath.split( '?' )[0];
          const copyPath=imagePath;
          const splitPath=copyPath.split( '/' );

          const imageName=splitPath[splitPath.length-1];
          const filePath=imagePath.split( imageName )[0];
          const filePathName=imagePath.split( imageName )[1];

          const correctPath=filePath;
          const currentName=imageName;

          const d=+new Date();
          const newFileName=d+'.jpg';
          this.copyFileToLocalDir( correctPath, currentName, newFileName );
        }

        this.checkEmptyValue();
      },
        error => console.error( 'Error cropping image', error )
      );

    } );
  }


  cropImage( fileUrl ) {
    this.crop.crop( fileUrl, { quality: 50 } )
      .then(
        newPath => {
          // this.showCroppedImage( newPath.split( '?' )[0] )
        },
        error => {
          alert( 'Error cropping image'+error );
        }
      );
  }



  copyFileToLocalDir( namePath, currentName, newFileName ) {
    this.file
      .copyFile( namePath, currentName, this.file.dataDirectory, newFileName )
      .then(
        success => {
          this.updateStoredImages( newFileName );
        },
        err => {
          alert( 'Error while storing file.'+JSON.stringify( err ) );
          this.presentToast( 'Error while storing file.' );
        }
      );
  }


  async updateStoredImages( name ) {
    try {
      const filePath=this.file.dataDirectory+name;
      const resPath=this.pathForImage( filePath );
      // const user_info=this.fullData[0];
      const newEntry={
        name,
        image_path: resPath,
        filePath
      };

      // this.fullData=[];
      this.fullData.push( newEntry );
      this.fullData=this.fullData.reverse();
      // this.checkEmptyValue();
      this.validateSubmitBtn=true;
      this.ref.detectChanges(); // trigger change detection cycle
      //} );
    } catch ( err ) {
      alert( err.error.message );

    }

  }



  /***:- post api data -:***/
  async startUpload( issueId ) {

    this.incrLen=0;
    this.arrLen=this.fullData.length;
    // await this.uploadImageData();
    const loading=await this.loadingCtrl.create();
    await loading.present();

    return new Promise( async ( resolve, reject ) => {

      await this.uploadImageData( issueId );
      await loading.dismiss();
      return resolve( true );

    } );
  }



  async uploadImageData( issueId ) {
    if ( this.incrLen<this.arrLen ) {

      const imgEntry=this.fullData[this.incrImg];

      if ( imgEntry.filePath ) {
        await this.file.resolveLocalFilesystemUrl( imgEntry.filePath ).then( async entry => {
          await ( entry as FileEntry ).file( async file => {
            const reader=new FileReader();
            const imgData=new FormData();
            reader.onloadend=async () => {
              const imgBlob=new Blob( [reader.result], {
                type: file.type
              } );

              imgData.append( 'file', imgBlob, file.name );
              imgData.append( 'service_id', issueId );


            };

            reader.readAsArrayBuffer( file );
            const loading=await this.loadingController.create();
            await loading.present();
            await this.api.authApiPostFile( 'upload-service-image', imgData, true ).then(
              async ( res: any ) => {
                loading.dismiss();
                if ( res.success ) {
                  this.incrLen++;
                  if ( this.incrLen===this.arrLen ) {
                    // const user=await res.data.user;
                    localStorage.removeItem( 'service' );
                    alert( 'Your request submitted successfully.' );

                    this.route.navigate( ['/thank-you'] );
                    return;
                  } else {
                    await this.uploadImageData( issueId );
                  }
                } else {
                  alert( JSON.stringify( res ) );
                  this.presentToast( 'File upload failed.' );
                  this.loginErr.errStatus=true;
                  this.loginErr.msg=res.message;

                  setTimeout( () => {
                    this.loginErr.errStatus=false;
                  }, 10000 );
                  // loading.dismiss();
                }
              },
              err => {
                console.log( 'err', err );
                if ( err.status===401 ) {
                  alert( err.error.message );
                  localStorage.clear();
                  this.route.navigate( ['/login'] );
                } else {
                  alert( 'file upload err:=> '+JSON.stringify( err ) );
                  loading.dismiss();
                }
              }
            ).catch( err => {

              {
                console.log( 'err', err );
                if ( err.status===401 ) {
                  alert( err.error.message );
                  localStorage.clear();
                  this.route.navigate( ['/login'] );
                } else {
                  alert( 'file upload catch:=> '+JSON.stringify( err ) );
                  loading.dismiss();
                }
              }

            } );

          } );
        } ).catch( err => {
          this.presentToast( 'Error while reading file.' );
        } );

      } else {
        alert( 'Please upload at least one service issue file.' );
      }

    } else {
      if ( this.incrLen===this.arrLen ) {
        this.loginErr={
          errStatus: true,
          msg: 'You have uploaded your problem successfully.'
        };
        return;
      }
    }
  }

  /****:- delete uploaded image -:****/
  async deleteImage( index, imgEntry ) {

    const prompt=await this.alertCtrl.create( {
      header: 'Are you sure want to delete?',
      // message: this.address,
      buttons: [
        {
          text: 'No',
          role: 'cancel',
          cssClass: 'secondary',
          handler: data => { }
        },
        {
          text: 'Yes',
          handler: async data => {
            // await this.deleteFileFromLocalStorage( imgEntry );
            this.fullData.splice( index, 1 );
            // this.checkEmptyValue();
          }
        }
      ],
      backdropDismiss: false
    } );
    await prompt.present();
  }


  deleteFileFromLocalStorage( imgEntry: any ) {
    this.storage.getItem( STORAGE_KEY ).then( images => {
      const arr=JSON.parse( images );
      const filtered=arr.filter( name => name!==imgEntry.name );
      this.storage.setItem( STORAGE_KEY, JSON.stringify( filtered ) );

      const correctPath=imgEntry.filePath.substr( 0, imgEntry.filePath.lastIndexOf( '/' )+1 );

      this.file.removeFile( correctPath, imgEntry.name ).then( res => {
        this.ref.detectChanges(); // trigger change detection cycle
        // this.presentToast( 'File removed.' );
      }, err => alert( 'local file delete error :'+JSON.stringify( err ) ) );
    }, err => alert( 'storage file error: '+JSON.stringify( err ) ) );
  }

  async picZoom( src: string, note: string ) {
    // this.helperService.alert(this.domSanitizer.bypassSecurityTrustUrl(src));
    const modal=await this.modalController.create( {
      component: ImageViewerComponent,
      componentProps: {
        imgSource: src,
        imgTitle: note,
        imgDescription: src
      },
      cssClass: 'modal-fullscreen',
      keyboardClose: true,
      showBackdrop: true
    } );

    return await modal.present();
  }

  /***:- update array -:***/
  async updateOpt( e, index, type ) {

    console.log( 'services', e.target.value );




    this.fullData=await this.fullData.map( ( val, i ) => {

      if ( i===index ) {
        /***:- angular event value -:***/
        let value=e.target.value;
        if ( type=='service' ) {
          /***:- ionic event value -:***/
          value=e.detail.value;
          value=( value ).toString();

        }
        val[type]=value;

      }
      return val;
    } );
    this.checkEmptyValue();
    console.log( this.fullData );
  }


  checkEmptyValue() {
    let count=0;
    this.fullData.map( ( e, i ) => {
      if ( !e.first_name||!e.last_name||!e.address||!e.phone||!e.service||!e.experience ) {
        count++;
      }
    } );

    if ( count>0 ) {
      this.validateSubmitBtn=true;
    } else {
      this.validateSubmitBtn=false;
    }
  }

  setData( data ) {
    localStorage.setItem( 'userInfo', JSON.stringify( data ) );

  }


  async onSubmit( values ) {
    if ( this.fullData.length>0 ) {
      values.service=localStorage.getItem( 'service' );
      await this.api.postApiData( this.url, values, true ).then(
        async ( res: any ) => {
          if ( res.success ) {
            const issueId=await res.data.service_id;
            localStorage.setItem( 'service_code', res.data.service_code );
            this.startUpload( issueId );
          } else {
            alert( 'line no.: 607' );
            alert( res.message );
            this.loginErr.errStatus=true;
            this.loginErr.msg=res.message;

            setTimeout( () => {
              this.loginErr.errStatus=false;
            }, 10000 );
          }
        },
        err => alert( 'data upload error: '+JSON.stringify( err ) ) );
    } else {
      alert( 'Please select at least one problem image.' );
      return 0;
    }
  }
}
