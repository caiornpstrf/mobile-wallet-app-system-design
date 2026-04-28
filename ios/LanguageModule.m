//
//  LanguageModule.m
//  assessment
//
//  Created by Caio de Oliveira Reis on 12/11/24.
//

#import "LanguageModule.h"

@implementation LanguageModule

RCT_EXPORT_MODULE(LanguageModule)

RCT_EXPORT_METHOD(getLanguage:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  @try {
    NSString *language = [[NSLocale preferredLanguages] firstObject];
    resolve(language);
  } @catch (NSException *exception) {
    reject(@"Error", @"failed.to.get.language", nil);
  }
}

@end
