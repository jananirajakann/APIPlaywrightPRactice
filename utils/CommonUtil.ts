import cryptoJs from 'crypto-js';
export class CommonUtil {
    private secretKey:string;

    constructor() {
        this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : '';
        if(process.env.SECRET_KEY){
            this.secretKey
        }
        else{
            throw new Error('SECRET_KEY is missing from .env file');
        }
     }
     public encryptData(data: string): string {
        const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
        console.log('Encrypted Data:', encryptedData);
        return encryptedData;
    }

    public decryptData(encryptedData: string): string {
        const bytes = cryptoJs.AES.decrypt(encryptedData, this.secretKey);
        const decryptedData = bytes.toString(cryptoJs.enc.Utf8);
        console.log('Decrypted Data:', decryptedData);
        return decryptedData;

}


}