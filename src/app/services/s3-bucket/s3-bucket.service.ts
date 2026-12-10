import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { S3 } from 'aws-sdk/clients/all';
import { LoaderService } from 'src/app/components/loader/loader.service';
import { Buffer } from 'buffer';
import { ToastService } from 'src/app/components/toast-notification/toast.service';

@Injectable({
  providedIn: 'root',
})
export class S3BucketService {
  private _server: S3;

  constructor(private _toast: ToastService, private _urlLoader: LoaderService) {
    this._server = new S3({
      accessKeyId: environment.s3.AWS_ACCESS_KEY,
      secretAccessKey: environment.s3.AWS_SECRET_KEY,
      region: environment.s3.REGION,
    });
  }

  async deleteFile(fileName: string) {
    const params = {
      Bucket: environment.s3.BUCKET_NAME,
      Key: fileName,
    };
    const deleteRequest = this._server.deleteObject(params);
    return await deleteRequest.promise();
  }

  async uploadFile(fileToUpload: File, showLoader = true) {
    try {
      let currentTime = new Date().getTime();

      let spilttedFileName = fileToUpload.name.split('.');
      let spilttedFileNameLength = spilttedFileName.length;

      let name = '';
      for (let index = 0; index < spilttedFileNameLength - 1; index++) {
        name = name + `${spilttedFileName[index]}-`;
      }

      let extension = spilttedFileName[spilttedFileNameLength - 1];
      let uniqueName = `${name}${currentTime}.${extension}`;

      const params = {
        Bucket: environment.s3.BUCKET_NAME,
        Key: fileToUpload.name ? uniqueName : new Date().getTime() + '.png',
        Body: fileToUpload,
        ACL: 'private',
        ContentType: fileToUpload.type ? fileToUpload.type : extension == 'png' || extension == 'jpg' || extension == 'jpeg' ? 'image/png' : 'video/mp4', //To prevent download
      };

      if (showLoader) {
        this._urlLoader.show();
      }
      return new Promise((resolve, reject) => {
        this._server
          .upload(params, (err: any, data: any): any => {
            this._urlLoader.hide();
            if (err) {
              this._toast.error(err);
              reject(err);
              return false;
            } else {
              data.Location = environment.s3.IMAGE_PREFIX + data.key;
              resolve(data);
            }
          })
          .on('httpUploadProgress', (progress: any) => {});
      });
    } catch (err) {
      this._urlLoader.hide();
      return Promise.reject(err);
    }
  }

  //

  async uploadThumbnailImage(fileToUpload: string, fileName: string) {
    const params = {
      Bucket: environment.s3.BUCKET_NAME,
      Key: new Date().getTime() + '.png',
      Body: Buffer.from(
        fileToUpload.replace(/^data:image\/\w+;base64,/, ''),
        'base64'
      ),
      ACL: 'private',
      ContentEncoding: 'base64',
      ContentType: 'image/png',
    };
    let ext = fileName.split('/');
    params['Key'] = `${new Date().getTime() + `.${ext[ext.length - 1]}`}`;
    this._urlLoader.show();
    return new Promise((resolve, reject) => {
      this._server
        .upload(params, (err: any, data: any): any => {
          this._urlLoader.hide();
          if (err) {
            this._toast.error(err);
            reject(err);
            return false;
          } else {
            resolve(data);
          }
        })
        .on('httpUploadProgress', (progress: any) => {});
    });
  }
  catch(err: any) {
    this._urlLoader.hide();
    return Promise.reject(err);
  }
}
