import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Char "mo:core/Char";
import List "mo:core/List";

actor {
  type FeatureFlag = {
    name : Text;
    triggered : Bool;
    description : Text;
    riskWeight : Nat;
  };

  type AnalysisResult = {
    prediction : Text;
    confidence : Nat;
    flags : [FeatureFlag];
  };

  func checkUrlLength(url : Text) : FeatureFlag {
    {
      name = "URL Length > 75 chars";
      triggered = url.size() > 75;
      description = "Long URLs can be suspicious and used to hide malicious intent";
      riskWeight = 5;
    };
  };

  func checkAtSymbol(url : Text) : FeatureFlag {
    {
      name = "Presence of @ symbol";
      triggered = url.contains(#char('@'));
      description = "@ symbol can be used to mislead users with fake credentials";
      riskWeight = 15;
    };
  };

  func checkHttpNotHttps(url : Text) : FeatureFlag {
    {
      name = "HTTP instead of HTTPS";
      triggered = url.startsWith(#text("http://"));
      description = "Secure sites should use HTTPS, not HTTP";
      riskWeight = 10;
    };
  };

  func checkIpAddressPattern(url : Text) : FeatureFlag {
    let segments = List.empty<Text>();
    let chars = url.chars().toArray();
    var current : List.List<Char> = List.empty<Char>();
    for (c in chars.values()) {
      if (c == '.' or c == '/' or c == ':') {
        let segment = Text.fromIter(current.values());
        segments.add(segment);
        current := List.empty<Char>();
      } else {
        current.add(c);
      };
    };
    if (current.size() > 0) {
      let segment = Text.fromIter(current.values());
      segments.add(segment);
    };

    let filteredSegments = segments.toArray().filter(
      func(segment) {
        let allDigits = segment.chars().all(
          func(c) { c >= '0' and c <= '9' }
        );
        allDigits and segment.size() > 0 and not segment.startsWith(#text("0x"));
      }
    );

    {
      name = "IP Address Pattern in URL";
      triggered = filteredSegments.size() >= 4;
      description = "IP addresses instead of domain names can be a sign of phishing";
      riskWeight = 20;
    };
  };

  func checkSuspiciousKeywords(url : Text) : FeatureFlag {
    let keywords = List.empty<Text>();
    keywords.add("login");
    keywords.add("secure");
    keywords.add("verify");
    keywords.add("update");
    keywords.add("bank");
    keywords.add("account");
    keywords.add("password");
    keywords.add("signin");
    keywords.add("confirm");
    keywords.add("paypal");
    keywords.add("ebay");
    keywords.add("amazon");

    let found = keywords.values().any(
      func(keyword) { url.contains(#text(keyword)) }
    );

    {
      name = "Suspicious Keywords in URL";
      triggered = found;
      description = "Phishing sites often use keywords related to security and credentials";
      riskWeight = 15;
    };
  };

  func containsChar(chars : [Char], c : Char) : Bool {
    for (elem in chars.values()) {
      if (c == elem) {
        return true;
      };
    };
    return false;
  };

  func checkSpecialCharCount(url : Text) : FeatureFlag {
    let specialChars = List.empty<Char>();
    specialChars.add('>');
    specialChars.add('<');
    specialChars.add('{');
    specialChars.add('}');
    specialChars.add('|');
    specialChars.add('^');

    let count = url.chars().toArray().filter(
      func(c) { containsChar(specialChars.toArray(), c) }
    ).size();

    {
      name = "High Special Character Count";
      triggered = count > 3;
      description = "Excessive special characters can indicate obfuscation";
      riskWeight = 10;
    };
  };

  func countCharacterOccurrences(text : Text, char : Char) : Nat {
    text.chars().toArray().filter(
      func(c) { c == char }
    ).size();
  };

  func checkSubdomainDepth(url : Text) : FeatureFlag {
    let segments = List.empty<Text>();
    let chars = url.chars().toArray();
    var current : List.List<Char> = List.empty<Char>();
    for (c in chars.values()) {
      if (c == '.' or c == '/' or c == ':') {
        let segment = Text.fromIter(current.values());
        segments.add(segment);
        current := List.empty<Char>();
      } else {
        current.add(c);
      };
    };
    if (current.size() > 0) {
      let segment = Text.fromIter(current.values());
      segments.add(segment);
    };
    {
      name = "Subdomain Depth > 3";
      triggered = segments.toArray().size() > 3;
      description = "Excessive subdomains can make URLs harder to verify";
      riskWeight = 10;
    };
  };

  func checkHyphenCount(url : Text) : FeatureFlag {
    let afterDoubleSlash = url.chars();
    let segmentText = Text.fromIter(afterDoubleSlash);
    let hyphenCount = countCharacterOccurrences(segmentText, '-');
    {
      name = "Hyphen Count > 2";
      triggered = hyphenCount > 2;
      description = "Multiple hyphens in domain name can be suspicious";
      riskWeight = 8;
    };
  };

  func checkNumericCharsInDomain(url : Text) : FeatureFlag {
    let segments = List.empty<Text>();
    let chars = url.chars().toArray();
    var current : List.List<Char> = List.empty<Char>();
    for (c in chars.values()) {
      if (c == '.' or c == '/' or c == ':') {
        let segment = Text.fromIter(current.values());
        segments.add(segment);
        current := List.empty<Char>();
      } else {
        current.add(c);
      };
    };
    if (current.size() > 0) {
      let segment = Text.fromIter(current.values());
      segments.add(segment);
    };

    let hasDIGIT = segments.toArray().filter(
      func(segment) {
        segment.chars().any(
          func(c) { c >= '0' and c <= '9' }
        );
      }
    ).size() > 0;

    {
      name = "Numeric Characters in Domain";
      triggered = hasDIGIT;
      description = "Suspicious sites sometimes use numbers in domain names";
      riskWeight = 8;
    };
  };

  func checkPathDepth(url : Text) : FeatureFlag {
    let slashCount = countCharacterOccurrences(url, '/');
    {
      name = "Path Depth > 5";
      triggered = slashCount > 5;
      description = "Long path depth can be used to hide true destination";
      riskWeight = 5;
    };
  };

  func checkQueryStringLength(url : Text) : FeatureFlag {
    let questionMarkPos = url.chars().toArray().findIndex(
      func(c) { c == '?' }
    );
    let queryStringLength = switch (questionMarkPos) {
      case (?pos) { pos };
      case (null) { 0 };
    };
    {
      name = "Query String Length > 100";
      triggered = queryStringLength > 100;
      description = "Long query strings can be used to obfuscate URLs";
      riskWeight = 5;
    };
  };

  func checkSuspiciousTld(url : Text) : FeatureFlag {
    let tlds = List.empty<Text>();
    tlds.add(".tk");
    tlds.add(".ml");
    tlds.add(".ga");
    tlds.add(".cf");
    tlds.add(".gq");
    tlds.add(".xyz");
    tlds.add(".top");
    tlds.add(".click");
    tlds.add(".link");

    let found = tlds.values().any(
      func(tld) { url.contains(#text(tld)) }
    );

    {
      name = "Suspicious TLD";
      triggered = found;
      description = "Certain TLDs are often used in phishing attacks";
      riskWeight = 15;
    };
  };

  func checkDoubleSlashInPath(url : Text) : FeatureFlag {
    {
      name = "Double Slash in Path";
      triggered = url.contains(#text("//"));
      description = "Double slashes can be used to mask redirects";
      riskWeight = 10;
    };
  };

  func checkPercentEncodedChars(url : Text) : FeatureFlag {
    {
      name = "Percent-Encoded Characters";
      triggered = url.contains(#text("%"));
      description = "Percent encoding can be used to obfuscate URLs";
      riskWeight = 8;
    };
  };

  func checkNonStandardPort(url : Text) : FeatureFlag {
    let portIndex = url.chars().toArray().findIndex(
      func(c) { c == ':' }
    );
    {
      name = "Non-Standard Port Number";
      triggered = switch (portIndex) {
        case (null) { false };
        case (_) {
          not url.contains(#text("80")) and not url.contains(#text("443"));
        };
      };
      description = "Non-standard port numbers in URLs can be suspicious";
      riskWeight = 10;
    };
  };

  func checkLongSubdomainLabel(url : Text) : FeatureFlag {
    let segments = List.empty<Text>();
    let chars = url.chars().toArray();
    var current : List.List<Char> = List.empty<Char>();
    for (c in chars.values()) {
      if (c == '.' or c == '/' or c == ':') {
        let segment = Text.fromIter(current.values());
        segments.add(segment);
        current := List.empty<Char>();
      } else {
        current.add(c);
      };
    };
    if (current.size() > 0) {
      let segment = Text.fromIter(current.values());
      segments.add(segment);
    };

    let longLabel = segments.toArray().filter(
      func(segment) { segment.size() > 20 }
    ).size() > 0;

    {
      name = "Very Long Subdomain Label";
      triggered = longLabel;
      description = "Long subdomain labels can be used to add extra information or hide intent";
      riskWeight = 8;
    };
  };

  func checkRedirectKeywords(url : Text) : FeatureFlag {
    let keywords = List.empty<Text>();
    keywords.add("redirect");
    keywords.add("redir");
    keywords.add("url=");
    keywords.add("link=");
    let found = keywords.values().any(
      func(keyword) { url.contains(#text(keyword)) }
    );

    {
      name = "Redirect Keywords in Query";
      triggered = found;
      description = "Redirects can be used to mislead users";
      riskWeight = 12;
    };
  };

  func checkVeryShortDomain(url : Text) : FeatureFlag {
    let segments = List.empty<Text>();
    let chars = url.chars().toArray();
    var current : List.List<Char> = List.empty<Char>();
    for (c in chars.values()) {
      if (c == '.' or c == '/' or c == ':') {
        let segment = Text.fromIter(current.values());
        segments.add(segment);
        current := List.empty<Char>();
      } else {
        current.add(c);
      };
    };
    if (current.size() > 0) {
      let segment = Text.fromIter(current.values());
      segments.add(segment);
    };

    let shortDomain = segments.toArray().filter(
      func(segment) { segment.size() < 4 }
    ).size() > 0;

    {
      name = "Very Short Domain Name";
      triggered = shortDomain;
      description = "Short domain names are often used for malicious purposes";
      riskWeight = 10;
    };
  };

  func checkExcessiveDots(url : Text) : FeatureFlag {
    let dotCount = countCharacterOccurrences(url, '.');
    {
      name = "Excessive Dots";
      triggered = dotCount > 5;
      description = "Excessive dots in URLs can indicate complexity and obfuscation";
      riskWeight = 8;
    };
  };

  func checkHexEncodingPatterns(url : Text) : FeatureFlag {
    {
      name = "Hex Encoding Patterns";
      triggered = url.contains(#text("0x"));
      description = "Hex encoding can be used to hide malicious intent";
      riskWeight = 10;
    };
  };

  func checkRepeatedHyphens(url : Text) : FeatureFlag {
    {
      name = "Multiple Consecutive Hyphens";
      triggered = url.contains(#text("--"));
      description = "Repeated hyphens are uncommon and can be used to bypass filters";
      riskWeight = 8;
    };
  };

  func checkTrustedBrandNames(url : Text) : FeatureFlag {
    let brandNames = List.empty<Text>();
    brandNames.add("paypal");
    brandNames.add("google");
    brandNames.add("apple");
    brandNames.add("microsoft");
    brandNames.add("amazon");
    brandNames.add("facebook");

    let found = brandNames.values().any(
      func(brand) { url.contains(#text(brand)) }
    );

    {
      name = "Trusted Brand Names in Suspicious Position";
      triggered = found and not url.endsWith(#text(".com"));
      description = "Impersonation of trusted brands is a common phishing tactic";
      riskWeight = 20;
    };
  };

  public query ({ caller }) func analyzeUrl(url : Text) : async AnalysisResult {
    let flags = [
      checkUrlLength(url),
      checkAtSymbol(url),
      checkHttpNotHttps(url),
      checkIpAddressPattern(url),
      checkSuspiciousKeywords(url),
      checkSpecialCharCount(url),
      checkSubdomainDepth(url),
      checkHyphenCount(url),
      checkNumericCharsInDomain(url),
      checkPathDepth(url),
      checkQueryStringLength(url),
      checkSuspiciousTld(url),
      checkDoubleSlashInPath(url),
      checkPercentEncodedChars(url),
      checkNonStandardPort(url),
      checkLongSubdomainLabel(url),
      checkRedirectKeywords(url),
      checkVeryShortDomain(url),
      checkExcessiveDots(url),
      checkHexEncodingPatterns(url),
      checkRepeatedHyphens(url),
      checkTrustedBrandNames(url),
    ];

    var score = 0;
    for (flag in flags.values()) {
      if (flag.triggered) {
        score += flag.riskWeight;
      };
    };

    let (prediction, confidence) = if (score <= 25) {
      ("Safe", 90 - (score * 2));
    } else if (score <= 55) {
      ("Suspicious", 60 + ((score - 26) * 1));
    } else {
      ("Phishing", Nat.min(95, 75 + (score - 56)));
    };

    {
      prediction;
      confidence;
      flags;
    };
  };
};
