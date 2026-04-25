import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Page() {
  return (
    <div className="flex flex-col gap-4 justify-center items-center h-screen">
     <Card className="max-w-xl w-full">
      <CardHeader>
        <CardTitle className="text-5xl">Name and Biography</CardTitle>
      </CardHeader>
      <CardContent>
        <p>

        </p>
      </CardContent>
     </Card>
    </div>
  )
}
