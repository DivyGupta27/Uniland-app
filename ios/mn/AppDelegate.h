#import <UIKit/UIKit.h>
#import <React/RCTBridgeDelegate.h>  // ✅ Correct
#import <React/RCTRootView.h>

@interface AppDelegate : UIResponder <UIApplicationDelegate, RCTBridgeDelegate>
@property (nonatomic, strong) UIWindow *window;
@end
