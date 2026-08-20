import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  // The EasyEDA import labels these contacts A1..A12, but this 16-contact
  // receptacle combines the duplicate USB-C power contacts.  The aliases
  // below follow the physical left-to-right contact order in the footprint.
  pin1: ["GND_R"],
  pin2: ["VBUS_R"],
  pin3: ["VBUS_L"],
  pin4: ["GND_L"],
  pin5: ["SBU2"],
  pin6: ["CC1"],
  pin7: ["D_N2"],
  pin8: ["D_P2"],
  pin9: ["D_N1"],
  pin10: ["D_P1"],
  pin11: ["CC2"],
  pin12: ["SBU1"],
  pin13: ["SHIELD1"],
  pin14: ["SHIELD2"],
  pin15: ["SHIELD3"],
  pin16: ["SHIELD4"]
} as const

export const TYPE_C_16PIN_5A_143 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C7431072"
  ]
}}
      manufacturerPartNumber="TYPE-C 16PIN 5A 143"
      footprint={<footprint>
        <hole pcbX="-2.890012mm" pcbY="0.9904794mm" diameter="0.649986mm" />
<hole pcbX="2.890012mm" pcbY="0.9904794mm" diameter="0.649986mm" />
<platedhole  portHints={["pin13"]} pcbX="-4.320032mm" pcbY="-2.6899806mm" holeWidth="0.700024mm" holeHeight="1.3000228mm" outerWidth="1.1999976mm" outerHeight="1.7999964mm" shape="pill" />
<platedhole  portHints={["pin14"]} pcbX="4.320032mm" pcbY="-2.6894726mm" holeWidth="0.700024mm" holeHeight="1.3000228mm" outerWidth="1.1999976mm" outerHeight="1.7999964mm" shape="pill" />
<platedhole  portHints={["pin15"]} pcbX="4.320032mm" pcbY="1.4906054mm" holeWidth="0.700024mm" holeHeight="1.5000224mm" outerWidth="1.1999976mm" outerHeight="1.999996mm" shape="pill" />
<platedhole  portHints={["pin16"]} pcbX="-4.320032mm" pcbY="1.4906054mm" holeWidth="0.700024mm" holeHeight="1.5000224mm" outerWidth="1.1999976mm" outerHeight="1.999996mm" shape="pill" />
<smtpad portHints={["pin1"]} pcbX="3.218434mm" pcbY="2.1649754mm" width="0.499999mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="2.400046mm" pcbY="2.1649754mm" width="0.499999mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="-2.399792mm" pcbY="2.1649754mm" width="0.499999mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="-3.199892mm" pcbY="2.1649754mm" width="0.499999mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="-1.749806mm" pcbY="2.1649754mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="-1.249934mm" pcbY="2.1649754mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="-0.749808mm" pcbY="2.1649754mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="-0.249936mm" pcbY="2.1649754mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin9"]} pcbX="0.25019mm" pcbY="2.1649754mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin10"]} pcbX="0.750062mm" pcbY="2.1649754mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin11"]} pcbX="1.250188mm" pcbY="2.1649754mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin12"]} pcbX="1.75006mm" pcbY="2.1649754mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<silkscreenpath route={[{"x":4.44510159999993,"y":-1.4385480000000825},{"x":4.44510159999993,"y":0.36820479999983036}]} />
<silkscreenpath route={[{"x":-4.444898399999943,"y":-3.681876000000102},{"x":-4.444898399999943,"y":-5.173008400000072},{"x":4.44510159999993,"y":-5.173008400000072},{"x":4.44510159999993,"y":-3.681876000000102}]} />
<silkscreenpath route={[{"x":-4.444898399999943,"y":0.36820479999983036},{"x":-4.444898399999943,"y":-1.4385480000000825}]} />
<silkscreentext text="{NAME}" pcbX="-0.007112mm" pcbY="3.7407934mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-5.172012000000109,"y":2.990793399999916},{"x":5.157787999999869,"y":2.990793399999916},{"x":5.157787999999869,"y":-5.535606600000051},{"x":-5.172012000000109,"y":-5.535606600000051},{"x":-5.172012000000109,"y":2.990793399999916}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C7431072.obj?uuid=7b2b5bea24f944ca8310215fac973989",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C7431072.step?uuid=7b2b5bea24f944ca8310215fac973989",
        pcbRotationOffset: 180,
        modelOriginPosition: { x: 0, y: -1.3874432000002344, z: -0.09000220000000003 },
      }}
      {...props}
    />
  )
}
