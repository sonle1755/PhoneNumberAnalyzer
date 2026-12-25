// using PhoneNumberAnalyzer.Business.Specifications.Leaf;
// using PhoneNumberAnalyzer.Data.Entities;
//
// namespace PhoneNumberAnalyzer.Business.Tests.Specifications.Leaf;
//
// public class ValueSetSpecificationTests
// {
//     [Fact]
//     public void IsSatisfiedBy_Whitelist_MatchedSpanIsInSet_ReturnsTrue()
//     {
//         var targets = new List<PositionRange>
//         {
//             new()
//             {
//                 IsReference = false,
//                 Length = 2,
//                 StartAt = 4,
//             },
//             new()
//             {
//                 IsReference = false,
//                 Length = 2,
//                 StartAt = 6,
//             },
//         };
//
//         var spec = new ValueSetSpecification(
//             targets: [.. targets],
//             values: ["28", "24", "49", "34"],
//             blacklist: false
//         );
//
//         var result = spec.IsSatisfiedBy("0912345628");
//
//         Assert.True(result);
//     }
//
//     [Fact]
//     public void IsSatisfiedBy_Whitelist_MatchedSpanNotInSet_ReturnsFalse()
//     {
//         var targets = new List<PositionRange>
//         {
//             new()
//             {
//                 IsReference = false,
//                 Length = 2,
//                 StartAt = 4,
//             },
//             new()
//             {
//                 IsReference = false,
//                 Length = 2,
//                 StartAt = 6,
//             },
//         };
//         var spec = new ValueSetSpecification(
//             targets: [.. targets],
//             values: ["28", "24", "49", "29"],
//             blacklist: false
//         );
//
//         var result = spec.IsSatisfiedBy("0912345678");
//
//         Assert.False(result);
//     }
// }
