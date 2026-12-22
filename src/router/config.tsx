import type { RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import Blog from "@/pages/Blog";
import WeddingPlannerCostNorthCountryNYPost from "@/pages/WeddingPlannerCostNorthCountryNYPost";
import DayOfVsFullServicePost from "@/pages/DayOfVsFullServicePost";
import WeddingVenueStylesPost from "@/pages/WeddingVenueStylesPost";
import WeddingPlannerCostUpstateNYPost from "@/pages/WeddingPlannerCostUpstateNYPost";
import WeddingPlanningChecklistPost from "@/pages/WeddingPlanningChecklistPost";
import AverageWeddingCostNorthCountryNYPost from "@/pages/AverageWeddingCostNorthCountryNYPost";
import WeddingVenueCostUpstateNYPost from "@/pages/WeddingVenueCostUpstateNYPost";
import WeddingDayTimelinePost from "@/pages/WeddingDayTimelinePost";
import WeddingVenueCostNorthCountryNYPost from "@/pages/WeddingVenueCostNorthCountryNYPost";
import WeddingPlanningTimeline12MonthsPost from "@/pages/WeddingPlanningTimeline12MonthsPost";
import DayOfCoordinatorVsWeddingPlannerPost from "@/pages/DayOfCoordinatorVsWeddingPlannerPost";
import WeddingPlanningTimelinePost from "@/pages/WeddingPlanningTimelinePost";
import HowToCreateWeddingBudgetPost from "@/pages/HowToCreateWeddingBudgetPost";
import HowToChooseWeddingVenueNorthCountryPost from "@/pages/HowToChooseWeddingVenueNorthCountryPost";
import OutdoorWeddingNorthCountryPost from "@/pages/OutdoorWeddingNorthCountryPost";
import HowToChooseWeddingCatererPost from "@/pages/HowToChooseWeddingCatererPost";
import DoYouNeedAWeddingPlannerPost from "@/pages/DoYouNeedAWeddingPlannerPost";
import WeddingSeatingChartGuidePost from "@/pages/WeddingSeatingChartGuidePost";
import HowToChooseWeddingPhotographerPost from "@/pages/HowToChooseWeddingPhotographerPost";
import MicroWeddingPlanningPost from "@/pages/MicroWeddingPlanningPost";
import HowToChooseWeddingDJPost from "@/pages/HowToChooseWeddingDJPost";
import HowToChooseWeddingFloristPost from "@/pages/HowToChooseWeddingFloristPost";
import HowToChooseWeddingCakePost from "@/pages/HowToChooseWeddingCakePost";
import WinterWeddingNorthCountryPost from "@/pages/WinterWeddingNorthCountryPost";
import WeddingHairMakeupNorthCountryPost from "@/pages/WeddingHairMakeupNorthCountryPost";
import Faq from "@/pages/Faq";
import FullServiceWeddingPlanning from "@/pages/FullServiceWeddingPlanning";
import MonthOfWeddingCoordination from "@/pages/MonthOfWeddingCoordination";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/faq",
    element: <Faq />,
  },
  {
    path: "/full-service-wedding-planning",
    element: <FullServiceWeddingPlanning />,
  },
  {
    path: "/month-of-wedding-coordination",
    element: <MonthOfWeddingCoordination />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/how-to-create-a-wedding-budget",
    element: <HowToCreateWeddingBudgetPost />,
  },
  {
    path: "/blog/how-to-choose-wedding-venue-north-country",
    element: <HowToChooseWeddingVenueNorthCountryPost />,
  },
  {
    path: "/blog/outdoor-wedding-north-country-ny",
    element: <OutdoorWeddingNorthCountryPost />,
  },
  {
    path: "/blog/how-to-choose-a-wedding-caterer",
    element: <HowToChooseWeddingCatererPost />,
  },
  {
    path: "/blog/do-you-need-a-wedding-planner",
    element: <DoYouNeedAWeddingPlannerPost />,
  },
  {
    path: "/blog/wedding-seating-chart-guide",
    element: <WeddingSeatingChartGuidePost />,
  },
  {
    path: "/blog/how-to-choose-wedding-photographer-north-country",
    element: <HowToChooseWeddingPhotographerPost />,
  },
  {
    path: "/blog/micro-wedding-planning-north-country-ny",
    element: <MicroWeddingPlanningPost />,
  },
  {
    path: "/blog/how-to-choose-wedding-dj-north-country",
    element: <HowToChooseWeddingDJPost />,
  },
  {
    path: "/blog/how-to-choose-wedding-florist-north-country",
    element: <HowToChooseWeddingFloristPost />,
  },
  {
    path: "/blog/how-to-choose-wedding-cake-north-country",
    element: <HowToChooseWeddingCakePost />,
  },
  {
    path: "/blog/winter-wedding-north-country",
    element: <WinterWeddingNorthCountryPost />,
  },
  {
    path: "/blog/wedding-hair-makeup-north-country-ny",
    element: <WeddingHairMakeupNorthCountryPost />,
  },
  {
    path: "/blog/wedding-venue-cost-north-country-ny",
    element: <WeddingVenueCostNorthCountryNYPost />,
  },
  {
    path: "/blog/wedding-planning-timeline-12-months",
    element: <WeddingPlanningTimeline12MonthsPost />,
  },
  {
    path: "/blog/wedding-venue-cost-upstate-ny-2026",
    element: <WeddingVenueCostUpstateNYPost />,
  },
  {
    path: "/blog/wedding-day-timeline-north-country-ny",
    element: <WeddingDayTimelinePost />,
  },
  {
    path: "/blog/wedding-planner-cost-north-country-ny",
    element: <WeddingPlannerCostNorthCountryNYPost />,
  },
  {
    path: "/blog/day-of-coordinator-vs-full-service-planner",
    element: <DayOfVsFullServicePost />,
  },
  {
    path: "/blog/day-of-coordinator-vs-wedding-planner",
    element: <DayOfCoordinatorVsWeddingPlannerPost />,
  },
  {
    path: "/blog/wedding-venue-styles-north-country-ny",
    element: <WeddingVenueStylesPost />,
  },
  {
    path: "/blog/wedding-planner-cost-upstate-ny",
    element: <WeddingPlannerCostUpstateNYPost />,
  },
  {
    path: "/blog/wedding-planning-checklist-north-country-ny",
    element: <WeddingPlanningChecklistPost />,
  },
  {
    path: "/blog/average-wedding-cost-north-country-ny",
    element: <AverageWeddingCostNorthCountryNYPost />,
  },
  {
    path: "/blog/wedding-planning-timeline",
    element: <WeddingPlanningTimelinePost />,
  },
  {
    path: "/404",
    element: <NotFound />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;